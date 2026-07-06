
import { Modal, Form, Input, Button, DatePicker } from "antd";
import { useEffect } from "react";
import dayjs from "dayjs";

interface EditCurrentEmploymentProps {
    open: boolean;
    setOpen: (value: boolean) => void;
    section: string;
    employeeData: any;
    setEmployeeData: React.Dispatch<React.SetStateAction<any>>;
    selectedEmployment: any;
}

const EditCurrentEmployment = ({ open, setOpen, section, employeeData, setEmployeeData, selectedEmployment }: EditCurrentEmploymentProps) => {
    const [form] = Form.useForm();
    console.log("selectedEmployment:", selectedEmployment);
    useEffect(() => {
        if (open && selectedEmployment) {
            form.setFieldsValue({
                companyName: selectedEmployment.companyName,
                role: selectedEmployment.role,
                joinDate: selectedEmployment.joinDate
                    ? dayjs(selectedEmployment.joinDate)
                    : null,
                manager: selectedEmployment.manager,
                department: selectedEmployment.department,

                // These come from employeeData
                workMode: employeeData.workMode,
                noticePeriod: employeeData.noticePeriod,
            });
        }
        console.log(employeeData);
    }, [open, selectedEmployment, employeeData, form]);

    const handleFinish = (values: any) => {
        setEmployeeData((prev: any) => ({
            ...prev,

            organizations: prev.organizations.map((org: any) =>
                org.workStatus === "active"
                    ? {
                        ...org,
                        companyName: values.companyName,
                        role: values.role,
                        joinDate: values.joinDate?.format("YYYY-MM-DD"),
                        manager: values.manager,
                        department: values.department,
                    }
                    : org
            ),

            workMode: values.workMode,
            noticePeriod: values.noticePeriod,
        }));
        form.resetFields();
        setOpen(false);
        
    };

    return (
        <Modal
            title="Edit Current Employment"
            open={open}
            onCancel={() => setOpen(false)}
            footer={null}
            centered
                styles={{
                    body: {
                        maxHeight: "80vh",
                        overflowY: "auto",
                    },
                }}
        >
            {section === "currentEmployment" && (
                <Form form={form} layout="vertical" onFinish={handleFinish}>
                    <Form.Item label="Company" name="companyName">
                        <Input />
                    </Form.Item>
                    <Form.Item label="Designation" name="role">
                        <Input />
                    </Form.Item>
                    <Form.Item label="Joining Date" name="joinDate">
                        <DatePicker style={{ width: "100%" }} />
                    </Form.Item>

                    <Form.Item label="Manager" name="manager">
                        <Input />
                    </Form.Item>
                    <Form.Item label="Department" name="department">
                        <Input />
                    </Form.Item>
                    <Form.Item label="Work Mode" name="workMode">
                        <Input />
                    </Form.Item>
                    <Form.Item label="Notice Period" name="noticePeriod">
                        <Input />
                    </Form.Item>

                    <div className="flex justify-end gap-2">
                        <Button onClick={() => setOpen(false)}>Cancel</Button>
                        <Button type="primary" htmlType="submit">Edit</Button>
                    </div>
                </Form>

            )}

        </Modal>
    )
}
export default EditCurrentEmployment;