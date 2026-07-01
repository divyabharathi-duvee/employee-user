
import { Modal, Form, Input, Button } from "antd";
import { useEffect } from "react";

interface EditContactProps {
    open: boolean;
    setOpen: (value: boolean) => void;
    section: string;
    employeeData: any;
    setEmployeeData: React.Dispatch<React.SetStateAction<any>>;
    selectedContact: any;
}

const EditContact = ({ open, setOpen, section, employeeData, setEmployeeData, selectedContact }: EditContactProps) => {
    const [form] = Form.useForm();

    useEffect(() => {
        if (open && selectedContact) {
            form.setFieldsValue({
                contactName: selectedContact.name,
                relationName: selectedContact.relation,
                phoneNumber: selectedContact.phone,
            });
        }
    }, [open, selectedContact, form]);

    const handleFinish = (values: any) => {
        setEmployeeData((prev: any) => ({
            ...prev,
            emergencyContact: prev.emergencyContact.map((contact: any) =>
                contact.id === selectedContact.id
                    ? {
                        ...contact,
                        name: values.contactName,
                        relation: values.relationName,
                        phone: values.phoneNumber,
                    }
                    : contact
            ),
        }));

        form.resetFields();
        setOpen(false);
    };

    return (
        <>
            <Modal
                title={section === "editContact" ? "Edit Emergency Info" : ""}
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
                {section === "editContact" && (
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleFinish}>
                        <Form.Item label="Enter Contact Name" name="contactName">
                            <Input />
                        </Form.Item>
                        <Form.Item label="Enter Relation Name" name="relationName">
                            <Input />
                        </Form.Item>
                        <Form.Item label="Phone Number" name="phoneNumber">
                            <Input />
                        </Form.Item>


                        <div className="flex justify-end gap-2">
                            <Button onClick={() => setOpen(false)}>Cancel</Button>
                            <Button type="primary" htmlType="submit">Save</Button>
                        </div>

                    </Form>
                )}

            </Modal>
        </>
    )

};
export default EditContact;