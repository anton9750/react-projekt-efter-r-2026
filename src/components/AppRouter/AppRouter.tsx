// Fil: /src/components/AppRouter/AppRouter.tsx
import { Routes, Route } from "react-router-dom";
import { HomePage } from "../../pages/HomePage/HomePage";
import { ErrorPage } from "../../pages/ErrorPage/ErrorPage";
import { EducationPage } from "../../pages/EducationPage/EducationPage";
import { FAQPage } from "../../pages/FAQPage/FAQPage";
import { ContactPage } from "../../pages/ContactPage/ContactPage";
import { GoalDetailPage } from "../../pages/GoalDetailPage/GoalDetailPage";
import { CustomGoalPage } from "../../pages/CustomGoalPage/CustomGoalPage";
import { LoginPage } from "../../pages/LoginPage/LoginPage";

// AppRouter samler alle appens routes ét sted, adskilt fra selve
// side-layoutet i App.tsx.
export const AppRouter = () => {
  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="/goal/:goal_id" element={<GoalDetailPage />} />
      <Route path="/undervisning" element={<EducationPage />} />
      <Route path="/byg-dit-eget-maal" element={<CustomGoalPage />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/kontakt" element={<ContactPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
};
