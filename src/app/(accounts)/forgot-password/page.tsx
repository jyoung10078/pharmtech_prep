import Account, { type Props } from "../Account";

export default function Page(props: Props) {
  return <Account mode="forgot-password" {...props} />;
}
