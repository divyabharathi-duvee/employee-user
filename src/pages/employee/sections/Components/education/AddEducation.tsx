
import { Modal, Form, Input, Button, DatePicker } from "antd";

interface AddEducationProps {
    open: boolean;
    setOpen: (value: boolean) => void;
    section: string;
    employeeData: any;
    setEmployeeData: React.Dispatch<React.SetStateAction<any>>;
}

const AddEducation =({open,setOpen,section,employeeData, setEmployeeData} : AddEducationProps) =>{
    const [form] = Form.useForm();



const handleAdd = (values: any) => {

    const newEducation = {
        id: `edu${Date.now()}`,
        degree: values.degree,
        institution: values.institution,
        startYear: values.startYear
            ? values.startYear.format("DD-MM-YYYY")
            : null,
        endYear: values.endYear
            ? values.endYear.format("DD-MM-YYYY")
            : null,
        cgpa: values.cgpa,
    };

    setEmployeeData((prev: any) => ({
        ...prev,
        education: [...prev.education, newEducation],
    }));

    form.resetFields();
    setOpen(false);
};

    return(
        <>
        <Modal
         title={section === "addEducation" ? "Add Education Details Here" : ""}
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
            {section === "addEducation" && (
                <Form
                form={form}
                layout="vertical"
                onFinish={handleAdd}>
                    <Form.Item label="Enter your Degree" name="degree">
                         <Input/>
                    </Form.Item>
                     <Form.Item label="Enter your Institution" name="institution">
                         <Input/>
                    </Form.Item>
                     <Form.Item label="Start Year" name="startYear">
                        <DatePicker className="w-full" format="DD/MM/YYYY" />
                    </Form.Item>
                     <Form.Item label="End Year" name="endYear">
                        <DatePicker className="w-full" format="DD/MM/YYYY" />
                    </Form.Item>
                    <Form.Item label="Enter your CGPA" name="cgpa">
                         <Input/>
                    </Form.Item>

                     <div className="flex justify-end gap-2">
                        <Button onClick={() => setOpen(false)}>Cancel</Button>
                        <Button type="primary" htmlType="submit">Add</Button>
                    </div>


                </Form>

            )}

        </Modal>
        </>
    )
}
export default AddEducation;