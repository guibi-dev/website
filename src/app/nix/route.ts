import { redirect } from "next/navigation";

export function GET() {
    redirect("https://raw.githubusercontent.com/guibi-dev/.dotfiles/main/automatic-install");
}
