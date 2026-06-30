
import { Modal, Form, Input, Button, DatePicker } from "antd";

interface AddContactProps {
    open: boolean;
    setOpen: (value: boolean) => void;
    section: string;
    employeeData: any;
    setEmployeeData: React.Dispatch<React.SetStateAction<any>>;
}

const AddContact = ({open,setOpen,section,employeeData, setEmployeeData} : AddContactProps) => {
      const [form] = Form.useForm();

const handleAdd = (values: any) => {
  const newContact = {
    id: `ec${Date.now()}`,
    name: values.contactName,
    relation: values.relationName,
    phone: values.phoneNumber,
  };

  setEmployeeData((prev: any) => ({
    ...prev,
    emergencyContact: [
      ...prev.emergencyContact,
      newContact,
    ],
  }));

  form.resetFields();
  setOpen(false);
};

      return(
        <>
        <Modal
         title={section === "addContact" ? "Add your Contact here" : ""}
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
            {section === "addContact" && (
                <Form
                  form={form}
                layout="vertical"
                onFinish={handleAdd}>
                    
                     <Form.Item label="Enter Contact Name" name="contactName">
                         <Input/>
                    </Form.Item>
                    <Form.Item label="Enter Relation Name" name="relationName">
                         <Input/>
                    </Form.Item>
                    <Form.Item label="Phone Number" name="phoneNumber">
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
};
export default AddContact;