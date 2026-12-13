import Account, { type Props } from "../(accounts)/Account";

export default function Page(props: Props) {
  return <Account mode="settings" {...props} />;
}
