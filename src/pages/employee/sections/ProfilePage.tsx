import { useState } from "react";
import { employees } from "../../../constants/employeeData";
import {
  AlertCircle, Award, Briefcase, Building2, Calendar,
  Clock, CreditCard, FileText, GraduationCap, Heart,
  History, Mail, MapPin, Phone, Star, Trophy,
  User, UserCheck, Zap, Pencil, UserRound, Plus, Trash2, X, Download,
  Edit
} from "lucide-react";
import EditProfile from "./Components/profile/EditProfile"
import EditEducation from "./Components/education/EditEducation"
import AddEducation from "./Components/education/AddEducation"
import AddSkills from "./Components/skills/AddSkills";
import AddContact from "./Components/contact/AddContact";
import EditContact from "./Components/contact/EditContact";
import { openResumePDF } from "../../../utils/resumeGenerator";
import EditCurrentEmployment from "./Components/currentEmployment/EditCurrentEmployment";
import AddPreviousEmployment from "../sections/Components/previousEmployment/AddPreviousEmployment";

// ── Static Employee Data ──────────────────────────────────────────────────────
const employee = employees;
const currentOrg = employee.organizations.find(
  (org) => org.workStatus === "active"
);
console.log("Current Organization:", currentOrg);
console.log(employee.organizations.map(org => org.workStatus));
const bg_color =
  currentOrg?.status === "active"
    ? "bg-green-300"
    : currentOrg?.status === "resigned"
      ? "bg-blue-300"
      : currentOrg?.status === "terminated"
        ? "bg-red-300"
        : currentOrg?.status === "professional_transition"
          ? "bg-violet-300"
          : currentOrg?.status === "inactive"
            ? "bg-amber-200"
            : "bg-gray-300";

// ── Utilities ─────────────────────────────────────────────────────────────────
const formatDate = (ds: string) =>
  new Date(ds).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

const calculateTenure = (start: string, end?: string | null) => {
  const s = new Date(start);
  const e = end ? new Date(end) : new Date();
  const months =
    (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth());
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (y > 0 && m > 0) return `${y}y ${m}m`;
  if (y > 0) return `${y} year${y > 1 ? "s" : ""}`;
  return `${m} month${m > 1 ? "s" : ""}`;
};

const totalExp = () => {
  const allOrgs = [employee.organizations];
  let total = 0;
  allOrgs.forEach((o) => {
    const s = new Date((o as any).joinDate);
    const e = (o as any).exitDate ? new Date((o as any).exitDate) : new Date();
    total += (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth());
  });
  const y = Math.floor(total / 12);
  const m = total % 12;
  if (y > 0 && m > 0) return `${y}y ${m}m`;
  if (y > 0) return `${y} year${y > 1 ? "s" : ""}`;
  return `${m} months`;
};

const statusConfig: Record<string, { label: string; cls: string }> = {
  active: { label: "Active", cls: "bg-[#e6f4f1] text-[#0d9488]" },
  inactive: { label: "Inactive", cls: "bg-yellow-50 text-yellow-400" },
  resigned: { label: "Resigned", cls: "bg-blue-50 text-blue-600" },
  terminated: { label: "Terminated", cls: "bg-red-50 text-red-600" },
  absconded: { label: "Absconded", cls: "bg-orange-50 text-orange-600" },
  professional_transition: { label: "Professional Transition", cls: "bg-purple-50 text-purple-600" },
};

// ── Tiny reusables ────────────────────────────────────────────────────────────
const StatusBadge = ({ status }: { status: string }) => {
  const cfg = statusConfig[status] || statusConfig.active;
  return (
    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
};

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${i <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"}`}
      />
    ))}
    <span className="text-xs text-gray-500 ml-1">{rating}</span>
  </div>
);

// ── Section wrapper — exact style from your screenshot ────────────────────────
const Card = ({
  icon: Icon,
  title,
  iconColor = "text-[#0d9488]",
  children,
  className = "",
  extra,
}: {
  icon: React.ElementType;
  title: React.ReactNode;
  iconColor?: string;
  children: React.ReactNode;
  className?: string;
  extra?: React.ReactNode;
}) => (
  <div className={`bg-white rounded-lg border border-gray-200 shadow-sm ${className}`}>
    <div className="flex items-center gap-2 px-5 py-3.5 border-b border-gray-100">
      <Icon className={`w-4 h-4 ${iconColor}`} />
      <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
      {extra && <div className="ml-auto">{extra}</div>}
    </div>
    <div className="px-5 py-4">{children}</div>
  </div>
);
// ── Info row — same label/value style as your screenshot ──────────────────────
const InfoRow = ({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
}) => (
  <div className="flex items-start gap-2.5 mb-3 last:mb-0">
    <Icon className="w-3.5 h-3.5 text-gray-300 mt-0.5 flex-shrink-0" />
    <div>
      <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">{label}</p>
      <p className="text-xs font-semibold text-gray-800 mt-0.5">{value || "—"}</p>
    </div>
  </div>
);

// ── Main ──────────────────────────────────────────────────────────────────────
export const ProfilePage = () => {

  const emp = employee;
  const { organizations, achievements } = emp;
  const [showAllExp, setShowAllExp] = useState(false);

  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");

  const handleEdit = (type: string) => {
    setSection(type);

    if (type === "currentEmployment") {
      const currentEmployment = employeeData.organizations.find(
        (org: any) => org.workStatus === "active"
      );

      setSelectedEmployment(currentEmployment);
    }

    setOpen(true);
  };
  // delete Education
  const handleDeleteEducation = (id: string) => {
    setEmployeeData((prev: any) => ({
      ...prev,
      education: prev.education.filter((edu: any) => edu.id !== id),
    }));
  };
  // delete Contact
  const handleDeleteContact = (id: string) => {
    setEmployeeData((prev: any) => ({
      ...prev,
      emergencyContact: prev.emergencyContact.filter(
        (contact: any) => contact.id !== id
      ),
    }));
  };
  // delete skills
  const handleDeleteSkill = (skillToDelete: string) => {
    setEmployeeData((prev: any) => ({
      ...prev,
      skills: prev.skills.filter(
        (skill: string) => skill !== skillToDelete
      ),
    }));
  };

  const [employeeData, setEmployeeData] = useState(employees);

  const [selectedEducation, setSelectedEducation] = useState<any>(null);
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [selectedEmployment, setSelectedEmployment] = useState<any>(null);

  const workHistory = employeeData.organizations.filter(
    (org: any) => org.workStatus !== "active"
  );


  const currentOrganization = employeeData.organizations.find(
    (org) => org.workStatus === "active"
  );

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* ── Header*/}
      <div className={` ${bg_color} px-6 py-5 mx-6 rounded`}>
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="w-14 h-14 rounded-full bg-gray-300 border-2 border-white shadow flex items-center justify-center flex-shrink-0">
            <User className="w-8 h-8 text-gray-500" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg font-bold text-gray-900">{emp.fullName}</h1>
              <StatusBadge status={organizations[0]?.status} />
              <button
                onClick={openResumePDF}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl ml-auto shrink-0
             bg-[#0d9488] hover:bg-[#0f766e] active:scale-95
             text-white text-xs font-semibold
             shadow-sm shadow-teal-200 transition-all"
              >
                <Download size={13} />
                Download PDF
              </button>
            </div>
            <p className="text-sm text-[#0d9488] font-medium mt-0.5">{organizations[0]?.role}</p>
            {/* <p className="text-xs text-gray-500 mt-0.5">Employee ID: {emp.employeeId}</p> */}
            <div className="flex items-center gap-1 mt-1.5 text-xs text-gray-500">
              <Clock className="w-3 h-3" />
              <span>Tenure at current: {calculateTenure(organizations[0]?.joinDate, organizations[0]?.exitDate)}</span>
              <span className="mx-1.5 text-gray-300">·</span>
              <Briefcase className="w-3 h-3" />
              <span>Total experience: {totalExp()}</span>
            </div>
            <div>

            </div>
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="p-4 md:p-6 space-y-4  mx-auto">

        {/* Row 1 — Personal | Identity Docs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <Card
            icon={User}
            title="Personal Information"
            extra={
              <button onClick={() => handleEdit("personal")}>
                <Pencil size={20} />
              </button>
            }
          >
            {/* <h1>Personal Information</h1> */}
            <InfoRow icon={UserRound} label="Full Name" value={employeeData.fullName} />
            <InfoRow icon={Calendar} label="Date of Birth" value={`${formatDate(employeeData.dob)}`} />
            <InfoRow icon={Phone} label="Phone Number" value={employeeData.phone} />
            {employeeData.alternatePhone && <InfoRow icon={Phone} label="Alternate Phone" value={employeeData.alternatePhone} />}
            <InfoRow icon={Mail} label="Email" value={employeeData.email} />
            <InfoRow icon={Heart} label="Blood Group" value={employeeData.bloodGroup} />
            <InfoRow icon={User} label="Languages" value={employeeData.languagesKnown.join(", ")} />
            <InfoRow icon={MapPin} label="Current City" value={`${employeeData.address.current.city}, ${employeeData.address.current.state}`} />
          </Card>

          <Card icon={CreditCard} title="Identity Documents">
            {[
              { label: "Aadhar Card", proof: emp.documents.aadharProof },
              { label: "PAN Card", proof: emp.documents.panProof },
              { label: "Passport", proof: emp.documents.passportProof },
              { label: "UAN", proof: emp.documents.uanProof },
            ].map(({ label, proof }) => (
              <div key={label} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-gray-300" />
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">{label}</span>
                </div>
                {proof ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-[#0d9488]">
                    <UserCheck className="w-3.5 h-3.5" /> Proof uploaded
                  </span>
                ) : (
                  <span className="text-xs text-gray-300">Not uploaded</span>
                )}
              </div>
            ))}
          </Card>
        </div>

        {/* Row 2 — Last / Current Employment */}
        <Card
          icon={Briefcase}
          title="Current Employment"
          extra={
            <button onClick={() => handleEdit("currentEmployment")}>
              <Pencil size={20} />
            </button>
          }
        >
          {currentOrganization ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <InfoRow icon={Building2} label="Company" value={currentOrganization.companyName} />
              <InfoRow icon={Briefcase} label="Designation" value={currentOrganization.role} />
              <InfoRow icon={Calendar} label="Joining Date" value={formatDate(currentOrganization.joinDate)} />
              {currentOrganization.exitDate && (
                <InfoRow
                  icon={Calendar}
                  label="Exit Date"
                  value={formatDate(currentOrganization.exitDate)}
                />
              )}
              <InfoRow icon={User} label="Manager" value={currentOrganization.manager} />
              <InfoRow icon={Briefcase} label="Department" value={currentOrganization.department} />
              <InfoRow icon={Briefcase} label="Work Mode" value={employeeData.workMode} />
              <InfoRow icon={Clock} label="Notice Period" value={employeeData.noticePeriod} />
            </div>
          ) : (
            <div className="py-6 text-center text-gray-500">
              This employee is not working currently.
            </div>
          )}
        </Card>

        {/* ── Experience Timeline ── */}
        <Card
          icon={History}
          title="Previous Work History"
          iconColor="text-[#0d9488]"
          extra={
            <button onClick={() => handleEdit("previousEmployment")}>
              <Plus size={20} />
            </button>
          }
        >
          <div className="space-y-0">
            {workHistory.length > 0 &&
              workHistory
                .slice(0, showAllExp ? undefined : 2)
                .map((org, i) => (
                  <div key={org.userExperienceId} className="flex gap-4 pb-5 last:pb-0">
                    {/* Timeline */}
                    <div className="flex flex-col items-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#0d9488] mt-1 flex-shrink-0" />

                      {i < (showAllExp ? workHistory.length : Math.min(2, workHistory.length)) - 1 && (
                        <div className="w-px flex-1 bg-[#0d9488]/20 mt-1" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 -mt-0.5">
                      {/* Role + status */}
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{org.role}</p>
                          <p className="text-xs text-gray-500">{org.companyName}</p>
                        </div>
                        <StatusBadge status={org.status} />
                      </div>

                      {/* Dates + tenure */}
                      <div className="flex items-center gap-2 mt-1.5 text-xs text-gray-400">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(org.joinDate)} — {org.exitDate ? formatDate(org.exitDate) : "Present"}</span>
                        <span className="text-gray-200">·</span>
                        <Clock className="w-3 h-3" />
                        <span>{calculateTenure(org.joinDate, org.exitDate)}</span>
                      </div>

                      {/* Exit reason box */}
                      {org.reasonForLeaving && (
                        <div className="mt-2 px-3 py-2 bg-yellow-50 border border-yellow-100 rounded text-xs">
                          <span className="font-medium text-yellow-800">Exit Reason: </span>
                          <span className="text-yellow-700">{org.reasonForLeaving}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
          </div>

          {workHistory.length > 2 && (
            <button
              onClick={() => setShowAllExp((v) => !v)}
              className="mt-3 text-xs text-[#0d9488] font-semibold hover:underline"
            >
              {showAllExp ? "Show less" : `Show ${workHistory.length - 2} more`}
            </button>
          )}

        </Card>

        {/* ── Achievements ── */}
        {achievements.length > 0 && (
          <Card icon={Trophy} title="Achievements" iconColor="text-amber-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {achievements.map((a, i) => (
                <div key={i} className={` rounded-lg p-3 ${a.bg_color}`}>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-amber-500 flex-shrink-0" />
                      <p className="text-sm font-semibold text-gray-900">{a.title}</p>
                    </div>
                    <span className={`text-[10px] ${a.cat_color} text-amber-700 px-2 py-0.5 rounded-full font-semibold whitespace-nowrap`}>
                      {a.category}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-1 ml-6">{a.company} · {formatDate(a.date)}</p>
                  <p className="text-xs text-gray-600 ml-6 mb-2">{a.description}</p>
                  <div className="ml-6">
                    <StarRating rating={a.rating} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Education */}
        <Card
          icon={GraduationCap}
          title="Education Details"
          extra={
            <button onClick={() => handleEdit("addEducation")}>
              <Plus size={20} />
            </button>
          }
        >
          {employeeData.education.map((edu, i) => (
            <div
              key={i}
              className="border border-gray-100 rounded-lg p-3 bg-gray-50/50"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {edu.degree}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {edu.institution}
                  </p>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setSelectedEducation(edu);
                      handleEdit("education");
                    }}
                  >
                    <Pencil size={18} />

                  </button>


                  <button onClick={() => handleDeleteEducation(edu.id)}>
                    <Trash2 size={18} className="text-red-500 hover:text-red-700" />
                  </button>

                </div>
              </div>

              <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                <Calendar className="w-3 h-3" />
                <span>
                  {edu.startYear} — {edu.endYear}
                </span>
                <span className="ml-2 font-semibold text-[#0d9488]">
                  CGPA {edu.cgpa}
                </span>
              </div>
            </div>
          ))}
        </Card>


        {/* skills */}


        <Card
          icon={Zap}
          title="Skills"
          extra={
            <button onClick={() => handleEdit("addSkills")}>
              <Plus size={20} />
            </button>
          }
        >
          <div className="flex flex-wrap gap-2">
            {employeeData.skills.map((skill: string) => (
              <span
                key={skill}
                className="flex items-center gap-2 px-3 py-1 bg-[#e6f4f1] text-[#0d9488] text-xs font-semibold rounded-full border border-[#99d6ce]"
              >
                <span>{skill}</span>

                <button
                  onClick={() => handleDeleteSkill(skill)}
                  className="hover:text-red-600 transition-colors"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
        </Card>

        {/* ── Emergency Contact ── */}
        <Card
          icon={AlertCircle}
          title="Emergency Contact"
          extra={
            <button onClick={() => handleEdit("addContact")}>
              <Plus size={22} />
            </button>
          }
        >
          {employeeData.emergencyContact.map((contact: any) => (
            <div
              key={contact.id}
              className="border border-gray-100 rounded-lg p-3 bg-gray-50/50"
            >
              <div className="flex justify-between items-start">
                <div className="flex gap-20 justify-around">
                  <InfoRow icon={User} label="Name" value={contact.name} />
                  <InfoRow icon={Heart} label="Relation" value={contact.relation} />
                  <InfoRow icon={Phone} label="Phone" value={contact.phone} />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setSelectedContact(contact);
                      handleEdit("editContact");
                    }}
                  >
                    <Pencil size={18} />

                  </button>

                  <button onClick={() => handleDeleteContact(contact.id)}>
                    <Trash2 size={18} className="text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Card>

        {/* rendering edit form */}

        <div>
          <EditProfile
            open={open && section === "personal"}
            setOpen={setOpen}
            section={section}
            employeeData={employeeData}
            setEmployeeData={setEmployeeData}
          />
          <EditEducation
            open={open && section === "education"}
            setOpen={setOpen}
            section={section}
            employeeData={employeeData}
            setEmployeeData={setEmployeeData}
            selectedEducation={selectedEducation}
          />
          <AddEducation
            open={open && section === "addEducation"}
            setOpen={setOpen}
            section={section}
            employeeData={employeeData}
            setEmployeeData={setEmployeeData}
          />
        </div>
        <AddSkills
          open={open && section === "addSkills"}
          setOpen={setOpen}
          section={section}
          employeeData={employeeData}
          setEmployeeData={setEmployeeData} />
        <AddContact
          open={open && section === "addContact"}
          setOpen={setOpen}
          section={section}
          employeeData={employeeData}
          setEmployeeData={setEmployeeData}
        />
        <EditContact
          open={open && section === "editContact"}
          setOpen={setOpen}
          section={section}
          employeeData={employeeData}
          setEmployeeData={setEmployeeData}
          selectedContact={selectedContact}
        />
        <EditCurrentEmployment
          open={open && section === "currentEmployment"}
          setOpen={setOpen}
          section={section}
          employeeData={employeeData}
          setEmployeeData={setEmployeeData}
          selectedEmployment={selectedEmployment}
        />
        <AddPreviousEmployment
          open={open && section === "previousEmployment"}
          setOpen={setOpen}
          section={section}
          employeeData={employeeData}
          setEmployeeData={setEmployeeData}
        />
      </div>
    </div>
  );
};
export default ProfilePage;



