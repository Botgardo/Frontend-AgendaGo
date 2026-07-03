'use client'

import LeftPanel from "@/src/components/auth/left_panel";
import RightPanel from "@/src/components/auth/right_panel";



export default function Page() {
  return (
    <div className="grid grid-cols-2 min-h-screen">
        <LeftPanel/>
        <RightPanel/>
    </div>
  );
}
