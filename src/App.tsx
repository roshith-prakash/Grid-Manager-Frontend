import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import toast from "react-hot-toast";
import { RiErrorWarningLine } from "react-icons/ri";
import { Footer, LoadingScreen, Navbar, Protector } from "./components";
import { useHasWeekendStarted } from "./functions/hasWeekendStarted";
import Landing from "./pages/Landing";

// Route-level code splitting for faster initial load
const Signup = lazy(() => import("./pages/Signup"));
const Login = lazy(() => import("./pages/Login"));
const Onboarding = lazy(() => import("./pages/Onboarding"));
const Signout = lazy(() => import("./pages/Signout"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const AuthAction = lazy(() => import("./pages/AuthAction"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Notices = lazy(() => import("./pages/Notices"));
const Contact = lazy(() => import("./pages/ContactUs"));
const Leaderboard = lazy(() => import("./pages/Leaderboard"));
const EditProfile = lazy(() => import("./pages/EditProfile"));
const Profile = lazy(() => import("./pages/Profile"));
const User = lazy(() => import("./pages/User"));
const CreateLeague = lazy(() => import("./pages/CreateLeague"));
const PublicLeagues = lazy(() => import("./pages/PublicLeagues"));
const League = lazy(() => import("./pages/League"));
const NotFound = lazy(() => import("./pages/NotFound"));

const WEEKEND_LOCK_TOAST_ID = "race-weekend-lock";

function App() {
  const hasWeekendStarted = useHasWeekendStarted();

  useEffect(() => {
    if (!hasWeekendStarted) return;

    toast(
      (t) => (
        <div className="flex items-center gap-4">
          <RiErrorWarningLine className="h-10 w-10" />
          <span className="text-sm md:text-base">
            The Race Weekend has started. Teams cannot be added or edited.
          </span>
          <button
            className="ml-auto px-3 py-1 bg-white text-red-600 font-medium rounded-md cursor-pointer transition"
            onClick={() => toast.dismiss(t.id)}
          >
            Dismiss
          </button>
        </div>
      ),
      { id: WEEKEND_LOCK_TOAST_ID, duration: Infinity }
    );
  }, [hasWeekendStarted]);

  return (
    <div className="min-h-screen font-f1 flex flex-col dark:bg-darkbg dark:text-darkmodetext">
      <BrowserRouter>
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<LoadingScreen />}>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/signin" element={<Login />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/signout" element={<Signout />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/auth-action" element={<AuthAction />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/notices" element={<Notices />} />
              <Route path="/contact" element={<Contact />} />

              {/* Protected routes */}
              <Route
                path="/leaderboard"
                element={
                  <Protector>
                    <Leaderboard />
                  </Protector>
                }
              />
              <Route
                path="/edit-profile"
                element={
                  <Protector>
                    <EditProfile />
                  </Protector>
                }
              />
              <Route
                path="/profile"
                element={
                  <Protector>
                    <Profile />
                  </Protector>
                }
              />
              <Route
                path="/user/:username"
                element={
                  <Protector>
                    <User />
                  </Protector>
                }
              />
              <Route
                path="/create-league"
                element={
                  <Protector>
                    <CreateLeague />
                  </Protector>
                }
              />
              <Route
                path="/leagues"
                element={
                  <Protector>
                    <PublicLeagues />
                  </Protector>
                }
              />
              <Route
                path="/leagues/:leagueId"
                element={
                  <Protector>
                    <League />
                  </Protector>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
