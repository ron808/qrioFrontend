import { redirect } from "next/navigation";
import { FLAGS } from "@/lib/flags";

/** qrio…/daily: the address people share. Today's paper plays on the solo screen. */
export default function DailyPage() {
  redirect(FLAGS.daily ? "/solo?daily" : "/");
}
