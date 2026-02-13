import { useStudents } from "@/contexts/StudentContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Medal, Award, Loader2 } from "lucide-react";

const rankIcons = [Trophy, Medal, Award];
const rankColors = ["text-warning", "text-muted-foreground", "text-accent"];

const TopStudents = () => {
  const { students, loading, error } = useStudents();
  const sorted = [...students].sort((a, b) => b.percentage - a.percentage);
  const top3 = sorted.slice(0, 3);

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
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-display font-bold text-foreground flex items-center gap-2">
          <Trophy className="w-6 h-6 text-warning" />
          Top Students Leaderboard
        </h2>
        <p className="text-muted-foreground mt-1">Ranked by overall percentage</p>
      </div>

      {/* Top 3 cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {top3.map((s, i) => {
          const Icon = rankIcons[i];
          return (
            <Card key={s.id} className={`shadow-card border-border hover:shadow-elevated transition-shadow duration-300 ${i === 0 ? "ring-2 ring-warning/30" : ""}`}>
              <CardContent className="p-6 text-center">
                <div className={`w-12 h-12 mx-auto rounded-full bg-muted flex items-center justify-center mb-3 ${rankColors[i]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                  Rank #{i + 1}
                </p>
                <h3 className="text-lg font-display font-bold text-foreground">{s.name}</h3>
                <p className="text-sm text-muted-foreground">{s.rollNumber} • {s.stream === "bioscience" ? "Bio Science" : "Science"}</p>
                <div className="mt-3 flex items-center justify-center gap-3">
                  <span className="text-2xl font-display font-bold text-gradient">{s.percentage}%</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                    s.percentage >= 90 ? "bg-success/10 text-success" :
                    s.percentage >= 70 ? "bg-primary/10 text-primary" :
                    "bg-warning/10 text-warning"
                  }`}>{s.grade}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Full table */}
      <Card className="shadow-card border-border">
        <CardHeader>
          <CardTitle className="font-display text-lg">Complete Rankings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Rank", "Name", "Roll No", "Stream", "Tamil", "English", "Maths", "Science", "Social Sci.", "Comp. Sci.", "Botany", "Zoology", "Total", "%", "Grade"].map((h) => (
                    <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map((s, i) => (
                  <tr key={s.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-3">
                      <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                        i === 0 ? "bg-warning/15 text-warning" :
                        i === 1 ? "bg-muted text-muted-foreground" :
                        i === 2 ? "bg-accent/15 text-accent" :
                        "text-muted-foreground"
                      }`}>{i + 1}</span>
                    </td>
                    <td className="py-3 px-3 font-medium text-foreground whitespace-nowrap">{s.name}</td>
                    <td className="py-3 px-3 text-muted-foreground">{s.rollNumber}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        s.stream === "bioscience" ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary"
                      }`}>
                        {s.stream === "bioscience" ? "Bio" : "CS"}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-foreground">{s.tamil}</td>
                    <td className="py-3 px-3 text-foreground">{s.english}</td>
                    <td className="py-3 px-3 text-foreground">{s.maths}</td>
                    <td className="py-3 px-3 text-foreground">{s.science}</td>
                    <td className="py-3 px-3 text-foreground">{s.socialScience}</td>
                    <td className="py-3 px-3 text-foreground">{s.computerScience}</td>
                    <td className="py-3 px-3 text-foreground">{s.botany ?? "-"}</td>
                    <td className="py-3 px-3 text-foreground">{s.zoology ?? "-"}</td>
                    <td className="py-3 px-3 font-semibold text-foreground">{s.total}</td>
                    <td className="py-3 px-3 font-bold text-foreground">{s.percentage}%</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                        s.percentage >= 90 ? "bg-success/10 text-success" :
                        s.percentage >= 70 ? "bg-primary/10 text-primary" :
                        s.percentage >= 50 ? "bg-warning/10 text-warning" :
                        "bg-destructive/10 text-destructive"
                      }`}>{s.grade}</span>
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

export default TopStudents;
