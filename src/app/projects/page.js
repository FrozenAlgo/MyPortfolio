import Link from "next/link";
import { FOLDER_PROJECTS } from "@/data/projectsList";
import WorksWheel from "@/components/ui/WorksWheel";
import RollingTextButton from "@/components/ui/RollingTextButton";

export const metadata = {
    title: "Projects | Arham",
    description: "Selected AI, full-stack, and client engineering builds.",
};

export default function ProjectsPage() {
    return (
        <main className="relative h-screen w-full overflow-hidden">
            {/* Top-Left Back Button (Clears fixed centered Header pill) */}
            <div className="fixed top-6 left-6 sm:left-10 z-40">
                <Link href="/">
                    <RollingTextButton
                        icon="ArrowLeft"
                        iconLeft
                        btn_text="Home"
                        className="px-3.5 py-2 rounded-xl border border-zinc-300/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md text-xs font-sanscode shadow-sm"
                    />
                </Link>
            </div>

            {/* Interactive 3D Ring & Drum Project Wheel */}
            <WorksWheel
                projects={FOLDER_PROJECTS}
                label="Works '26"
                action="View"
                className="h-full w-full"
            />
        </main>
    );
}