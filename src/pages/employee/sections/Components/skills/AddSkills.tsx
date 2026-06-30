
import { Modal, Form, Input, Button, DatePicker } from "antd";

interface AddSkillsProps {
    open: boolean;
    setOpen: (value: boolean) => void;
    section: string;
    employeeData: any;
    setEmployeeData: React.Dispatch<React.SetStateAction<any>>;

}

const AddSkills =({open,setOpen,section,employeeData, setEmployeeData} : AddSkillsProps) =>{
    const [form] = Form.useForm();

const handleAdd = (values: any) => {
  setEmployeeData((prev: any) => ({
    ...prev,
    skills: [...prev.skills, values.skills],
  }));

  form.resetFields();
  setOpen(false);
};
console.log(employeeData.skills);
    return(
        <>
        <Modal
        title={section === "addSkills" ? "Add Skills" : ""}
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
            {section === "addSkills" && (
                <Form
                form={form}
                layout="vertical"
                onFinish={handleAdd}>

                     <Form.Item label="Enter your Skills" name="skills">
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
export default AddSkills;