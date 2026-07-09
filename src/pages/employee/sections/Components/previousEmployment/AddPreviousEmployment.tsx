
import { Modal, Form, Input, Button, DatePicker } from "antd";

interface AddPreviousEmploymentProps {
    open: boolean;
    setOpen: (value: boolean) => void;
    section: string;
    employeeData: any;
    setEmployeeData: React.Dispatch<React.SetStateAction<any>>;
}


const AddPreviousEmployment = ({ open, setOpen, section, employeeData, setEmployeeData }: AddPreviousEmploymentProps) => {
    const [form] = Form.useForm();
    

    const handleAdd = (values: any) => {
        const newPreviousEmployment = {
            companyId: `ce${Date.now()}`,
            userExperienceId: `ue${Date.now()}`,
            workStatus: "inactive",
            status: "resigned",
            role: values.companyRole,
            companyName: values.companyName,
            joinDate: values.joinDate.format("YYYY-MM-DD"),
            exitDate: values.exitDate.format("YYYY-MM-DD"),
            reasonForLeaving: values.reasonForLeaving,
            rating: null,
        };
        
        setEmployeeData((prevData: any) => ({
            ...prevData,
            organizations: [
                ...prevData.organizations,
                newPreviousEmployment,
            ],
        }));

        form.resetFields();
        setOpen(false)
    };
    

    return (
        <div>
            <Modal
                title={section === "previousEmployment" ? "Add Previous Work History " : ""}
                open={open}
                onCancel={() => setOpen(false)}
                footer={null}
                centered
                styles={{
                    body: {
                        maxHeight: "80vh",
                        overflowY: "auto",
                    },
                }}>
                {section === "previousEmployment" && (
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleAdd}>
                        <Form.Item label="Enter your Role" name="companyRole" rules={[{ required: true, message: "Please enter Company Role" }]}>
                            <Input />
                        </Form.Item>
                        <Form.Item label="Enter your Company Name" name="companyName" rules={[{ required: true, message: "Please enter Company Name" }]}>
                            <Input />
                        </Form.Item>
                        <Form.Item label="Join Date" name="joinDate">
                            <DatePicker className="w-full" format="YYYY-MM-DD" />
                        </Form.Item>
                        <Form.Item label="End Date" name="exitDate">
                            <DatePicker className="w-full" format="YYYY-MM-DD" />
                        </Form.Item>
                        <Form.Item label="Enter Reason for Leaving" name="reasonForLeaving" rules={[{ required: true, message: "Please Enter a Reason" }]}>
                            <Input />
                        </Form.Item>

                        <div className="flex justify-end gap-2">
                            <Button onClick={() => setOpen(false)}>Cancel</Button>
                            <Button type="primary" htmlType="submit">Add</Button>
                        </div>

                    </Form>
                )}

            </Modal>
        </div>

    )
};
export default AddPreviousEmployment;