import { redirect } from "next/navigation";

/** The old repository list; every repo is now on the Work page. */
export default function OpenSourcePage() {
  redirect("/projects");
}
