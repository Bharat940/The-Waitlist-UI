### The Waitlist UI

So this is a simple page design which has the fields for the business people for a internal tools waitlist.

It is built using:
* **Framework:** Next.js (App Router)
* **Styling:** Tailwind CSS
* **Hosting:** [https://waitlistuibharat.netlify.app/](https://waitlistuibharat.netlify.app/)

The goal of the page was to build a waitlist page with the validation and UI accuracy and simplicity

The email for the subscribing was validated with the regex and as well as making sure that only the business emails can be subscribed various major emails (gmail.com, yahoo.com, hotmail.com etc.) are blocked.

The reason field for the "Why do you need access?" question was validated so that the reason's character count is minimum of 20 characters, with a characters counter so that the user can see how much they need to write. Also maked sure that the white spaces are not counted in the reason.

The errors in any field is shown below the respective field and maded sure that the submit button is disabled until all the fields are not right.

On the successful submission the form changes to the text *You have been added to the queue.*

During the development the one problem that occured was about the regex validation as I don't know much about it so I read about it a little bit (Usually I use something like zod for form validations) and then used various different ones some simple and some complex. Some of the complex patterns hard to understand. Thus after testing various forms and using help from the AI I preffered using a simple regex for the validation of the email.