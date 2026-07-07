import {
  FavouriteIcon,
  Brain01Icon,
  DigestionIcon,
  KidneysIcon,
  DropletIcon,
  LungsIcon,
  BoneIcon,
  Brain02Icon,
  FemaleSymbolIcon,
  BabyIcon,
  BodyPartMuscleIcon,
  EyeIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

export type Area = {
  id: string;
  label: string;
  icon: IconSvgElement;
  /** Maps to a Doctor.specialtyKey used for filtering. */
  specialty: string;
};

// "Where does it hurt?" — body areas / concerns mapped to specialties.
export const areas: Area[] = [
  { id: "heart", label: "Heart", icon: FavouriteIcon, specialty: "Cardiology" },
  { id: "brain", label: "Brain / Head", icon: Brain01Icon, specialty: "Mental Health" },
  { id: "stomach", label: "Stomach", icon: DigestionIcon, specialty: "Nutrition" },
  { id: "kidney", label: "Kidney", icon: KidneysIcon, specialty: "Nephrology" },
  { id: "diabetes", label: "Diabetes", icon: DropletIcon, specialty: "Endocrinology" },
  { id: "lungs", label: "Lungs", icon: LungsIcon, specialty: "Respiratory" },
  { id: "bones", label: "Bones", icon: BoneIcon, specialty: "General Practice" },
  { id: "mental", label: "Mental Health", icon: Brain02Icon, specialty: "Mental Health" },
  { id: "women", label: "Women's Health", icon: FemaleSymbolIcon, specialty: "Endocrinology" },
  { id: "child", label: "Child Health", icon: BabyIcon, specialty: "General Practice" },
  { id: "skin", label: "Skin", icon: BodyPartMuscleIcon, specialty: "General Practice" },
  { id: "eyes", label: "Eyes", icon: EyeIcon, specialty: "General Practice" },
];
