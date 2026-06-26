import { Modal, Form, Input, Button, DatePicker } from "antd";

import dayjs from "dayjs";

interface EditProfileProps {
    open: boolean;
    setOpen: (value: boolean) => void;
    section: string;
    employeeData: any;
    setEmployeeData: React.Dispatch<React.SetStateAction<any>>;
}

const EditProfile = ({
    open,
    setOpen,
    section,
    employeeData,
    setEmployeeData,
}: EditProfileProps) => {
    const [form] = Form.useForm();

    const handleSave = (values: any) => {
    setEmployeeData((prev: any) => ({
        ...prev,
        fullName: values.fullName,
        dob: values.dateOfBirth.format("YYYY-MM-DD"),
        phone: values.phone,
        email: values.email,
        bloodGroup: values.bloodgroup,
        languagesKnown: values.languages,
        address: {
            ...prev.address,
            current: {
                ...prev.address.current,
                city: values.city,
                state: values.state,
            }
        }


    }));
    setOpen(false);
};

    // console.log(employees.fullName);

    return (
        <Modal
            title={
                section === "personal"
                    ? "Edit Personal Information"
                    : section === "education"
                        ? "Edit Education"
                        : section === "experience"
                            ? "Edit Experience"
                            : "Edit Profile"
            }
            open={open}
            onCancel={() => setOpen(false)}
            footer={null}
        >
            {section === "personal" && (
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSave}
                >
                    <Form.Item
                        label="Full Name"
                        name="fullName"
                        initialValue={employeeData.fullName}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="Date of Birth"
                        name="dateOfBirth"
                        initialValue={dayjs(employeeData.dob)}
                    >
                        <DatePicker
                            className="w-full"
                            format="DD/MM/YYYY"
                        />
                    </Form.Item>

                    <Form.Item
                        label="Phone Number"
                        name="phone"
                        initialValue={employeeData.phone}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="Email"
                        name="email"
                        initialValue={employeeData.email}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="Blood Group"
                        name="bloodgroup"
                        initialValue={employeeData.bloodGroup}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="Languages"
                        name="languages"
                        initialValue={employeeData.languagesKnown}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="City"
                        name="city"
                        initialValue={employeeData.address.current.city}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="State"
                        name="state"
                        initialValue={employeeData.address.current.state}
                    >
                        <Input />
                    </Form.Item>

                    <div className="flex justify-end gap-2">
                        <Button onClick={() => setOpen(false)}>
                            Cancel
                        </Button>

                        <Button type="primary" htmlType="submit">
                            Save
                        </Button>
                    </div>
                </Form>
            )}

            {section === "education" && (
                <div>Education Form goes here...</div>
               
            )}

            {section === "experience" && (
                <div>Experience Form goes here...</div>
            )}
        </Modal>
    );
};

export default EditProfile;