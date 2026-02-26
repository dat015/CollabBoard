import { ActionSection } from "./ActionSection";
import { RecentBoards } from "./RecentBoards";


const HomePage = () => {
  return (
    <div className="min-h-screen  font-sans">
        <ActionSection />

        {/* <RecentBoards /> */}
      
      {/* Footer (Optional) */}
      <footer className="text-center py-8 text-gray-400 text-sm">
        © 2026 CollabBoard Inc. All rights reserved.
      </footer>
    </div>
  );
};

export default HomePage;