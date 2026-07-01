import { Modal, Form, Input, Button, DatePicker } from "antd";
import { useEffect } from "react";
import dayjs from "dayjs";

interface EditEducationProps {
    open: boolean;
    setOpen: (value: boolean) => void;
    section: string;
    employeeData: any;
    setEmployeeData: React.Dispatch<React.SetStateAction<any>>;
    selectedEducation: any;
}

const EditEducation = ({
    open,
    setOpen,
    section,
    employeeData,
    setEmployeeData,
    selectedEducation,
}: EditEducationProps) => {
    const [form] = Form.useForm();

    useEffect(() => {

        if (open && selectedEducation) {
            form.setFieldsValue({
                degree: selectedEducation.degree,
                institution: selectedEducation.institution,
                startYear: selectedEducation.startYear
                    ? dayjs(selectedEducation.startYear, "DD-MM-YYYY")
                    : null,
                endYear: selectedEducation.endYear
                    ? dayjs(selectedEducation.endYear, "DD-MM-YYYY")
                    : null,
                cgpa: selectedEducation.cgpa,
            });
        }
    }, [open, selectedEducation, form]);

    const handleFinish = (values: any) => {
        setEmployeeData((prev: any) => ({
            ...prev,
            education: prev.education.map((edu: any) =>
                edu.id === selectedEducation.id
                    ? {
                        ...edu,
                        degree: values.degree,
                        institution: values.institution,
                        startYear: values.startYear
                            ? values.startYear.format("DD-MM-YYYY")
                            : null,
                        endYear: values.endYear
                            ? values.endYear.format("DD-MM-YYYY")
                            : null,
                        cgpa: values.cgpa,
                    }
                    : edu
            ),
        }));

        form.resetFields();
        setOpen(false);
    };

    return (
        <>
            <Modal
                title={section === "education" ? "Edit Education Information" : ""}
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
                {section === "education" && (
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleFinish}
                    >
                        <Form.Item label="Degree" name="degree">
                            <Input />
                        </Form.Item>
                        <Form.Item label="Institution" name="institution">
                            <Input />
                        </Form.Item>
                        <Form.Item label="Start Year" name="startYear">
                            <DatePicker className="w-full" format="DD/MM/YYYY" />
                        </Form.Item>
                        <Form.Item label="End Year" name="endYear">
                            <DatePicker className="w-full" format="DD/MM/YYYY" />
                        </Form.Item>
                        <Form.Item label="CGPA" name="cgpa">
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
    );
};

export default EditEducation;