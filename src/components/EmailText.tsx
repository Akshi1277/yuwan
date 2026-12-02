/** Lets a long email wrap after the "@" on narrow screens instead of mid-word. */
export function EmailText({ email }: { email: string }) {
  const [user, domain] = email.split("@");
  return (
    <span>
      {user}@<wbr />
      {domain}
    </span>
  );
}
