// import { Navigate } from "react-router-dom";
// import { ROUTES_PATH } from "../constant";

// const ProtectedRoute = ({ route, children }) => {

//   console.log(route, children, 'protected routes data')
//   return <>
//     {
//         // If user didnt select template redirect to home 
//         (route == ROUTES_PATH.FORM_SECTIONS || route == ROUTES_PATH.PREVIEW) && !localStorage.getItem("userData") ? <Navigate to={ROUTES_PATH.HOME} replace /> :
//         // If user selected or filled any form redirect to form page
//         route == ROUTES_PATH.PREVIEW && !localStorage.getItem("isAllFormsFilled") ? <Navigate to={ROUTES_PATH.FORM_SECTIONS} replace /> : 
//         // If user filled and selected details redirect to children 
//         children
//     }

//   </>
// };
// export default ProtectedRoute;




import { Navigate } from "react-router-dom";
import { ROUTES_PATH } from "../constant";

const ProtectedRoute = ({ route, children }) => {
  const userData = localStorage.getItem("userData");
  const isAllFormsFilled = localStorage.getItem("isAllFormsFilled") === "true"; // STRICT CHECK

  //  Block direct access to FORM & PREVIEW if no user exists
  if ((route === ROUTES_PATH.FORM_SECTIONS || route === ROUTES_PATH.PREVIEW) && !userData) {
    return <Navigate to={ROUTES_PATH.HOME} replace />;
  }

  //  Block preview if last form NOT submitted
  if (route === ROUTES_PATH.PREVIEW && !isAllFormsFilled) {
    return <Navigate to={ROUTES_PATH.FORM_SECTIONS} replace />;
  }

  // Allow render
  return children;
};

export default ProtectedRoute;
