import React, { useState } from "react";
import { useStudents } from "@/contexts/StudentContext";
import { calculateTotal, getGrade, getMaxMarks, StudentMarks } from "@/types/student";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { UserPlus, Save } from "lucide-react";

const subjects = [
  { key: "tamil", label: "Tamil" },
  { key: "english", label: "English" },
  { key: "maths", label: "Mathematics" },
  { key: "science", label: "Science" },
  { key: "socialScience", label: "Social Science" },
  { key: "computerScience", label: "Computer Science" },
];

const bioSubjects = [
  { key: "botany", label: "Botany" },
  { key: "zoology", label: "Zoology" },
];

const StudentPortal = () => {
  const { addStudent } = useStudents();
  const [form, setForm] = useState({
    name: "",
    rollNumber: "",
    stream: "science" as "science" | "bioscience",
    tamil: "",
    english: "",
    maths: "",
    science: "",
    socialScience: "",
    computerScience: "",
    botany: "",
    zoology: "",
  });

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.rollNumber) {
      toast.error("Please fill in student name and roll number");
      return;
    }

    const allSubjects = [...subjects, ...(form.stream === "bioscience" ? bioSubjects : [])];
    for (const sub of allSubjects) {
      const val = Number((form as any)[sub.key]);
      if (isNaN(val) || val < 0 || val > 100) {
        toast.error(`${sub.label} marks must be between 0 and 100`);
        return;
      }
    }

    const marks: any = {};
    allSubjects.forEach((s) => {
      marks[s.key] = Number((form as any)[s.key]);
    });

    const total = calculateTotal({ ...marks, stream: form.stream });
    const maxMarks = getMaxMarks(form.stream);
    const percentage = parseFloat(((total / maxMarks) * 100).toFixed(2));

    const student: StudentMarks = {
      id: Date.now().toString(),
      name: form.name,
      rollNumber: form.rollNumber,
      stream: form.stream,
      ...marks,
      total,
      percentage,
      grade: getGrade(percentage),
    };

    setSaving(true);
    try {
      await addStudent(student);
      toast.success(`${form.name}'s marks have been recorded successfully!`);
      setForm({
        name: "", rollNumber: "", stream: "science",
        tamil: "", english: "", maths: "", science: "",
        socialScience: "", computerScience: "", botany: "", zoology: "",
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save student");
    } finally {
      setSaving(false);
    }
  };

  const allSubjects = [...subjects, ...(form.stream === "bioscience" ? bioSubjects : [])];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-display font-bold text-foreground flex items-center gap-2">
          <UserPlus className="w-6 h-6 text-primary" />
          Student Portal
        </h2>
        <p className="text-muted-foreground mt-1">Enter student details and subject marks</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="shadow-card border-border">
          <CardHeader>
            <CardTitle className="font-display text-base">Student Information</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-foreground">Student Name</Label>
              <Input
                placeholder="Enter full name"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="bg-muted/50"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-foreground">Roll Number</Label>
              <Input
                placeholder="e.g. S006"
                value={form.rollNumber}
                onChange={(e) => handleChange("rollNumber", e.target.value)}
                className="bg-muted/50"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-foreground">Stream</Label>
              <Select value={form.stream} onValueChange={(v) => handleChange("stream", v)}>
                <SelectTrigger className="bg-muted/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="science">Science (CS)</SelectItem>
                  <SelectItem value="bioscience">Bio Science</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border">
          <CardHeader>
            <CardTitle className="font-display text-base">Subject Marks (out of 100)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {allSubjects.map((sub) => (
                <div key={sub.key} className="space-y-2">
                  <Label className="text-foreground text-sm">{sub.label}</Label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="0 - 100"
                    value={(form as any)[sub.key]}
                    onChange={(e) => handleChange(sub.key, e.target.value)}
                    className="bg-muted/50"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Button
          type="submit"
          disabled={saving}
          className="gradient-primary text-primary-foreground font-semibold px-8 h-11 hover:opacity-90 transition-opacity"
        >
          <Save className="w-4 h-4 mr-2" />
          {saving ? "Saving…" : "Save Student Marks"}
        </Button>
      </form>
    </div>
  );
};

export default StudentPortal;
