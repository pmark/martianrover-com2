"use client";

import { useEffect, useRef, useState, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { handleInquiry, type State } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Loader2 } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg py-6">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {pending ? "Analyzing..." : "Submit Inquiry"}
    </Button>
  );
}

export function ContactForm() {
  const initialState: State = { status: 'idle', message: '' };
  const [state, formAction] = useActionState(handleInquiry, initialState);
  const [isAlertOpen, setAlertOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.status === 'success') {
      setAlertOpen(true);
      formRef.current?.reset();
    }
    if (state.status === 'error' && state.message && !state.errors) {
        toast({
            variant: "destructive",
            title: "Submission Error",
            description: state.message,
        });
    }
  }, [state, toast]);

  return (
    <>
      <form ref={formRef} action={formAction} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Your Name" required aria-describedby="name-error" />
              {state.errors?.name && <p id="name-error" className="text-sm text-destructive">{state.errors.name.join(', ')}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="your@email.com" required aria-describedby="email-error" />
              {state.errors?.email && <p id="email-error" className="text-sm text-destructive">{state.errors.email.join(', ')}</p>}
            </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" name="message" placeholder="Tell us how we can help with your software project." className="min-h-[150px]" required aria-describedby="message-error" />
          {state.errors?.message && <p id="message-error" className="text-sm text-destructive">{state.errors.message.join(', ')}</p>}
        </div>
        <SubmitButton />
      </form>
      <AlertDialog open={isAlertOpen} onOpenChange={setAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Inquiry Received!</AlertDialogTitle>
            <AlertDialogDescription>
              {state.message}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="text-sm space-y-2 max-h-60 overflow-y-auto pr-4">
            {state.suggestions?.map((suggestion, index) => (
                <div key={index} className="flex items-start">
                    <span className="mr-2 text-accent">&#10003;</span>
                    <p className="flex-1">{suggestion}</p>
                </div>
            ))}
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setAlertOpen(false)}>Close</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
