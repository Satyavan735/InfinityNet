import React, { useEffect, useState } from "react";
import { PlanNotificationContext } from "./PlanNotificationContext";
import { activePlanService } from "../api/api";
import { useAuth } from "../api/useAuth";
import dayjs from "dayjs";

export const PlanNotificationProvider = ({ children }) => {
  const [expired, setExpired] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const checkPlanStatus = async () => {
      if (!user) return;

      try {
        const response = await activePlanService.getActivePlanByUserID(
          user.user_data.id
        );
        const plans = response.data;
        const today = dayjs();

        const hasExpired = plans.some((plan) => {
          const dueDate = dayjs(plan.dueDate);
          return (
            dueDate.diff(today, "day") <= 0 && plan.status === "Plan Expired"
          );
        });

        setExpired(hasExpired);
      } catch (error) {
        console.error("Failed to check plan status:", error);
      }
    };

    checkPlanStatus();
  }, [user]);

  return (
    <PlanNotificationContext.Provider value={{ expired }}>
      {children}
    </PlanNotificationContext.Provider>
  );
};
