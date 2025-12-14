import { FaListUl } from "react-icons/fa";
import { GrDocumentText } from "react-icons/gr";
import { IoPieChartSharp } from "react-icons/io5";
import { MdSpeed } from "react-icons/md";
import { PiFirstAidKitBold } from "react-icons/pi";
import { TfiEmail } from "react-icons/tfi";
import type { ReactElement } from "react";

export type NavItem = {
  title: string;
  icon: ReactElement;
  to?: string;
  isHovered?: boolean;
  children?: Array<{
    title: string;
    to?: string;
    isHovered?: boolean;
    children?: Array<{
      title: string;
      to: string;
    }>;
  }>;
};

export const navList: NavItem[] = [
  {
    title: "Dashboard",
    icon: <MdSpeed size={20} className="text-text-muted group-hover:text-primary-100 duration-300" />,
  },
  {
    title: "Email",
    icon: <TfiEmail size={20} className="text-text-muted group-hover:text-primary-100 duration-300" />,
    isHovered: false,
    children: [
      {
        title: "Inbox",
        to: "/email-inbox",
      },
      {
        title: "Read Email",
        to: "/email-read",
      },
      {
        title: "Email Compose",
        to: "/email-compose",
      },
    ],
  },
  {
    title: "UI Elements",
    icon: <PiFirstAidKitBold size={20} className="text-text-muted group-hover:text-primary-100 duration-300" />,
    isHovered: false,
    children: [
      { title: "Alerts", to: "/ui-alerts" },
      { title: "Buttons", to: "/ui-buttons" },
      { title: "Badge", to: "/ui-badge" },
      { title: "Cards", to: "/ui-cards" },
      { title: "Carousel", to: "/ui-carousel" },
      { title: "Dropdowns", to: "/ui-dropdowns" },
      { title: "Grid", to: "/ui-grid" },
      { title: "Images", to: "/ui-images" },
      { title: "Lightbox", to: "/ui-lightbox" },
      { title: "Modals", to: "/ui-modals" },
      { title: "Pagination", to: "/ui-pagination" },
      { title: "Popover & Tooltips", to: "/ui-popover-tooltips" },
      { title: "Progress Bars", to: "/ui-progressbars" },
      { title: "Tabs & Accordions", to: "/ui-tabs-accordions" },
      { title: "Typography", to: "/ui-typography" },
      { title: "Video", to: "/ui-video" },
      { title: "Utilities", to: "/ui-utilities" },
      { title: "Colors", to: "/ui-colors" },
      { title: "Offcanvas", to: "/ui-offcanvas" },
    ],
  },
  {
    title: "Forms",
    icon: <GrDocumentText size={20} className="text-text-muted group-hover:text-primary-100 duration-300" />,
    isHovered: false,
    children: [
      { title: "Form Elements", to: "/forms-elements" },
      { title: "Form Validation", to: "/forms-validation" },
      { title: "Form Advanced", to: "/forms-advanced" },
      { title: "Form Editors", to: "/forms-editors" },
      { title: "Form File Upload", to: "/forms-file-upload" },
      { title: "Form Xeditable", to: "/forms-xeditable" },
    ],
  },
  {
    title: "More",
    icon: <FaListUl size={20} className="text-text-muted group-hover:text-primary-100 duration-300" />,
    isHovered: false,
    children: [
      { title: "Calendar", to: "/more-calendar" },
      { title: "Chat", to: "/more-chat" },
      { title: "Kanban", to: "/more-kanban" },
      {
        title: "Icons",
        isHovered: false,
        children: [
          {
            title: "Material Design",
            to: "/icons-material-design",
          },
          {
            title: "Ion Icons",
            to: "/icons-ion-icons",
          },
          {
            title: "Font Awesome",
            to: "/icons-font-awsome",
          },
          {
            title: "Themify Icons",
            to: "/icons-dripicons",
          },
          {
            title: "Typicons Icons",
            to: "/icons-typicons-iconss",
          },
        ],
      },
      {
        title: "Tables",
        isHovered: false,
        children: [
          {
            title: "Basic Tables",
            to: "/tables-basic",
          },
          {
            title: "Data Tables",
            to: "/tables-data",
          },
          {
            title: "Responsive Table",
            to: "/table-reponsive",
          },
          {
            title: "Editable Table",
            to: "/table-editable",
          },
        ],
      },
      {
        title: "Maps",
        isHovered: false,
        children: [
          {
            title: "Google Maps",
            to: "/maps-google",
          },
          {
            title: "Vector Maps",
            to: "/maps-vector",
          },
        ],
      },
      { title: "Range Slider", to: "/more-range-slider" },
      { title: "Session Timeout", to: "/more-session-timeout" },
    ],
  },
  {
    title: "Charts",
    icon: <IoPieChartSharp size={20} className="text-text-muted group-hover:text-primary-100 duration-300" />,
    children: [
      {
        title: "Apex Charts",
        to: "/apex-charts",
      },
      {
        title: "Chartjs Chart",
        to: "/chartjs-chart",
      },
      {
        title: "Sparkline Chart",
        to: "/sparkline-chart",
      },
      {
        title: "C3 Chart",
        to: "/c3-chart",
      },
      {
        title: "Jquery Knob Chart",
        to: "/jquery-knob-chart",
      },
    ],
  },
  {
    title: "Pages",
    icon: <PiFirstAidKitBold size={20} className="text-text-muted group-hover:text-primary-100 duration-300" />,
    children: [
      {
        title: "Timeline",
        to: "/timeline",
      },
      {
        title: "Invoice",
        to: "/invoice",
      },
      {
        title: "Directory",
        to: "/directory",
      },
      {
        title: "Login",
        to: "/login",
      },
      {
        title: "Register",
        to: "/register",
      },
      {
        title: "Recover Password",
        to: "/recover-password",
      },
      {
        title: "Lock Screen",
        to: "/lock-screen",
      },
      {
        title: "Black Page",
        to: "/blank-page",
      },
      {
        title: "Error 404",
        to: "/error-404",
      },
      {
        title: "Error 500",
        to: "/error-500",
      },
    ],
  },
];
