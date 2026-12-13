import Account, { type Props } from "../Account";

export default function Page(props: Props) {
  return <Account mode="sign-up" {...props} />;
}
