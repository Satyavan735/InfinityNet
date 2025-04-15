import { createContext, useContext } from "react";

export const PlanNotificationContext = createContext();
export const usePlanNotification = () => useContext(PlanNotificationContext);
