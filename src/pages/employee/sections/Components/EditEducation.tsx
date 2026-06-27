import { Modal, Form, Input, Button, DatePicker } from "antd";
import dayjs from "dayjs";



interface EditEducationProps {
    open: boolean;
    setOpen: (value: boolean) => void;
    section: string;
    educationData: any;
    setEducationData: React.Dispatch<React.SetStateAction<any>>;
}

const EditEducation= ({
    open,
    setOpen,
    section,
    educationData,
    setEducationData,
}: EditEducationProps) => {
    const [form] = Form.useForm();


    return(
        <Modal
        title={section === "education" ? "Edit Education Information" : ""}
         open={open}
            onCancel={() => setOpen(false)}
            footer={null}
        >
            {section === "education" && (
                 <Form
                    form={form}
                    layout="vertical"
                    onFinish={() =>{}}
                >
                <Form.Item
                        label="Full Name"
                        name="fullName"
                        initialValue={educationData.education.degree}
                    >
                        <Input />
                    </Form.Item>
                     <Form.Item
                        label="Full Name"
                        name="fullName"
                        initialValue={educationData.education.institution}
                    >
                        <Input />
                    </Form.Item>

                                     <Form.Item
                                        label="Start Year"
                                        name="startYear"
                                        initialValue={dayjs(educationData.startYear)}
                                    >
                                        <DatePicker
                                            className="w-full"
                                            format="DD/MM/YYYY"
                                        />
                                    </Form.Item>
                                    <Form.Item
                                        label="End Year"
                                        name="endYear"
                                        initialValue={dayjs(educationData.endYear)}
                                    >
                                        <DatePicker
                                            className="w-full"
                                            format="DD/MM/YYYY"
                                        />
                                    </Form.Item>
                                     <Form.Item
                                                            label="Date of Birth"
                                                            name="dateOfBirth"
                                                            initialValue={dayjs(educationData.dob)}
                                                        >
                                                            <DatePicker
                                                                className="w-full"
                                                                format="DD/MM/YYYY"
                                                            />
                                                        </Form.Item>






                </Form>

            )  }
            

        </Modal>
    )
};

export default EditEducation;