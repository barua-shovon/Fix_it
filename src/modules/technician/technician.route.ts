import { Router } from "express";
import { technicianController } from "./technician.controller";
import { auth } from "../../middleware/auth";
import { Role } from "../../../generated/prisma/enums";

const router = Router();

// public
router.get("/", technicianController.getAllTechnician);

// router.get(
//   "/profile",
//   auth(Role.TECHNICIAN),
//   technicianController.getTechnicianProfile,
// );

router.get("/profile/:id", technicianController.getTechnicianProfile);

router.get(
  "/bookings",
  auth(Role.ADMIN, Role.TECHNICIAN),
  technicianController.getAllTechnicianBookings,
);

router.get(
  "/availability",
  auth(Role.TECHNICIAN),
  technicianController.getTechnicianAvailability,
);

router.get("/:id", technicianController.getTechnicianReviews);

router.post(
  "/profile",
  auth(Role.ADMIN, Role.TECHNICIAN),
  technicianController.createTechnicianProfile,
);

router.put(
  "/profile",
  auth(Role.ADMIN, Role.TECHNICIAN),
  technicianController.updateTechnicianProfile,
);

router.post(
  "/availability",
  auth(Role.ADMIN, Role.TECHNICIAN),
  technicianController.createAvailabilitySlot,
);

router.put(
  "/availability/:slotId",
  auth(Role.ADMIN, Role.TECHNICIAN),
  technicianController.updateAvailabilitySlot,
);

router.patch(
  "/bookings/:id",
  auth(Role.ADMIN, Role.TECHNICIAN),
  technicianController.updateBookingStatus,
);

export const technicianRouter = router;
