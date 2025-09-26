import React from "react";
// import {Button} from '@workspace/ui';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "app/components/ui/alert-dialog";
import { Button } from "~/components/ui/button";

export function Welcome() {
  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      {/* <Button text="Button"></Button> */}
      <div>
        <p className="text-3xl font-bold text-center text-gray-900 dark:text-white">
          Work space
        </p>
        
        <AlertDialog>
          <AlertDialogTrigger className="mt-4 btn">
            <Button variant="outline">Open</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your
                account and remove your data from our servers.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Continue</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </main>
  );
}
