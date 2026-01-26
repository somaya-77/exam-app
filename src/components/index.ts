// ATOMS
import { Avatar, AvatarFallback, AvatarImage } from "./atoms/avatar";
import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
    BreadcrumbEllipsis,
} from "./atoms/breadcrumb";
import { Button } from "./atoms/button";
import ExamApp from "./atoms/exam-app";
import Icon from "./atoms/icon";
import { Input } from "./atoms/input";
import PlatformItem from "./atoms/platform-item";
import QuestionCard from "./atoms/question-card";
import QuizProgress from "./atoms/quiz-progress";
import RePathForm from "./atoms/re-path-form";
import { Label } from "./atoms/label";
import Cart from "./atoms/cart";
import BackLink from "./molecules/back-link";


// MOLECULES
import Logo from "./molecules/logo";
import { PasswordInput } from "./molecules/password-input";
import Platform from "./molecules/platform";
import { QuizNavigation } from "./molecules/quiz-navigation";
import SidebarLinks from "./molecules/sidebar-links";
import TypeInputs from "./molecules/type-inputs";
import UserInfo from "./molecules/user-info";
import ListAccount from "./molecules/list-account";
import Header from "./molecules/header";
import Navbar from "./molecules/navbar";

// ORGANISM
import Fields from "./organism/fields";
import Sidebar from "./organism/sidebar";
// TEMPLATES
import AuthForm from "./templates/auth/AuthForm";
import AuthInfoPanel from "./templates/auth/AuthInfoPanel";
import Subjects from "./templates/dashboard/subjects";
import Exam from "./templates/dashboard/exam";
import Questions from "./templates/dashboard/questions";
import Profile from "./templates/dashboard/settings/profile";
import SingleQuestion from "./templates/dashboard/single-question";
import Answers from "./templates/dashboard/answers";
import ControlShowQuestion from "./templates/dashboard/control-show-question";
import Timer from "./templates/dashboard/timer";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "./atoms/input-otp";
import OTPTimer from "./molecules/otp-timer";








export {
    // ATOMS
    Cart,
    Icon,
    Label,
    Input,
    Avatar,
    Button,
    ExamApp,
    BackLink,
    InputOTP,
    RePathForm,
    Breadcrumb,
     AvatarFallback, AvatarImage,
    QuestionCard,
    PlatformItem,
    QuizProgress,
    InputOTPSlot,
    InputOTPGroup,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    InputOTPSeparator,
    BreadcrumbSeparator,
    BreadcrumbEllipsis,
    
    
    // MOLECULES
    Logo,
    Header,
    Navbar,
    Platform,
    OTPTimer,
    UserInfo,
    TypeInputs,
    ListAccount,
    SidebarLinks,
    PasswordInput,
    QuizNavigation,
    
    
    // ORGANISM
    Fields,
    Sidebar,
    
    
    // TEMPLATES
    Exam,
    Timer,
    Answers,
    Profile,
    Subjects,
    AuthForm,
    Questions,
    AuthInfoPanel,
    SingleQuestion,
    ControlShowQuestion,
}