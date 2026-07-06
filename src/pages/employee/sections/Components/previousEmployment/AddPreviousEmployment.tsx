
// import { Modal, Form, Input, Button, DatePicker } from "antd";

// interface AddPreviousEmploymentProps {
//   open: boolean;
//   setOpen: (value: boolean) => void;
//   section: string;
//   employeeData: any;
//   setEmployeeData: React.Dispatch<React.SetStateAction<any>>;
// }

// const AddPreviousEmployment = ({ open, setOpen, section, employeeData, setEmployeeData }: AddPreviousEmploymentProps) => {
//   const [form] = Form.useForm();

//   const handleAdd = (values: any) => {
//     const newEmployment = {
//       companyId: `ce${Date.now()}`,
//         userExperienceId: `ue${Date.now()}`,
//         workStatus: "inactive",
//         companyName: values.companyName,
//         joinDate: values.joinDate.format("YYYY-MM-DD"),
//         exitDate: values.exitDate.format("YYYY-MM-DD"),
//         role: values.role,
//         status: values.status,
//         rating: values.rating,
//         reasonForLeaving: values.reasonForLeaving
//     };
//     setEmployeeData((prevData: any) => ({
//       ...prevData,
//       [section]: [...prevData[section], newEmployment]
//     }));
//     form.resetFields();
//     setOpen(false);
//   };    

//   return(

//   )}