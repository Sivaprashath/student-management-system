import { useStudents } from "@/contexts/StudentContext";
import { Users, TrendingUp, Award, BookOpen, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const statsIcons = [Users, TrendingUp, Award, BookOpen];

const Index = () => {
  const { students, loading, error } = useStudents();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }
  if (error) {
    return (
      <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive">
        <p className="font-medium">Could not load students</p>
        <p className="text-sm mt-1">{error}</p>
        <p className="text-sm mt-2">Make sure the backend is running (e.g. npm run dev in the server folder).</p>
      </div>
    );
  }

  const totalStudents = students.length;
  const avgPercentage = students.length
    ? (students.reduce((a, b) => a + b.percentage, 0) / students.length).toFixed(1)
    : "0";
  const topStudent = students.length
    ? [...students].sort((a, b) => b.percentage - a.percentage)[0]
    : null;
  const passRate = students.length
    ? ((students.filter((s) => s.percentage >= 40).length / students.length) * 100).toFixed(0)
    : "0";

  const stats = [
    { label: "Total Students", value: totalStudents, icon: 0, color: "text-primary" },
    { label: "Avg. Percentage", value: `${avgPercentage}%`, icon: 1, color: "text-accent" },
    { label: "Top Scorer", value: topStudent?.name || "-", sub: topStudent ? `${topStudent.percentage}%` : "", icon: 2, color: "text-warning" },
    { label: "Pass Rate", value: `${passRate}%`, icon: 3, color: "text-success" },
  ];

  const recentStudents = [...students].slice(-5).reverse();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h2 className="text-2xl font-display font-bold text-foreground">Welcome back! 👋</h2>
        <p className="text-muted-foreground mt-1">Here's an overview of student performance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = statsIcons[stat.icon];
          return (
            <Card key={i} className="shadow-card border-border hover:shadow-elevated transition-shadow duration-300">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                    <p className="text-2xl font-display font-bold text-foreground mt-2">{stat.value}</p>
                    {(stat as any).sub && (
                      <p className="text-xs text-muted-foreground mt-1">{(stat as any).sub}</p>
                    )}
                  </div>
                  <div className={`w-10 h-10 rounded-xl bg-muted flex items-center justify-center ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="shadow-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg">Recent Students</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Roll No</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Stream</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Percentage</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Grade</th>
                </tr>
              </thead>
              <tbody>
                {recentStudents.map((s) => (
                  <tr key={s.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 font-medium text-foreground">{s.name}</td>
                    <td className="py-3 px-4 text-muted-foreground">{s.rollNumber}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        s.stream === "bioscience"
                          ? "bg-accent/10 text-accent"
                          : "bg-primary/10 text-primary"
                      }`}>
                        {s.stream === "bioscience" ? "Bio Science" : "Science"}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-foreground">{s.percentage}%</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        s.percentage >= 90 ? "bg-success/10 text-success" :
                        s.percentage >= 70 ? "bg-primary/10 text-primary" :
                        s.percentage >= 50 ? "bg-warning/10 text-warning" :
                        "bg-destructive/10 text-destructive"
                      }`}>
                        {s.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;
