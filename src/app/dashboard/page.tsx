import Account, { type Props } from "../(accounts)/Account";

export const metadata = { robots: { index: false } };

export default function Page(props: Props) {
  return <Account mode="dashboard" {...props} />;
}
