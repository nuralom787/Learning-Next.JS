
import Link from "next/link";
import { Button } from "../components/ui/button";

export default function Home() {
  return (
    <div>
      <h1>Hello World</h1>
      <Button variant={"ghost"}>Click Me</Button>
      <Link href={"/about"}>About</Link>
    </div>
  );
}
