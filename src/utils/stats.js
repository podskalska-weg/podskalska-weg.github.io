// Pomocné funkce pro výpočet statistik bonusových bodů (2 body = známka 1)

export function getStudentStats(student, topics = [], pointsPerGrade = 2) {
  const ptsMap = student.points || {};
  let totalPoints = 0;
  topics.forEach((t) => {
    totalPoints += Number(ptsMap[t.id] || 0);
  });
  const earnedGrades = Math.floor(totalPoints / pointsPerGrade);
  const givenGrades = Math.min(Number(student.givenGrades || 0), earnedGrades);
  const pendingGrades = Math.max(0, earnedGrades - givenGrades);
  const remainder = totalPoints % pointsPerGrade;
  return { totalPoints, earnedGrades, givenGrades, pendingGrades, remainder };
}

export function getClassPendingGrades(cls, pointsPerGrade = 2) {
  return (cls?.students || []).reduce((acc, student) => {
    const { pendingGrades } = getStudentStats(student, cls.topics || [], pointsPerGrade);
    return acc + pendingGrades;
  }, 0);
}

export function getTotalPendingGrades(bonusData) {
  const pointsPerGrade = bonusData?.pointsPerGrade || 2;
  return (bonusData?.classes || []).reduce(
    (sum, cls) => sum + getClassPendingGrades(cls, pointsPerGrade),
    0
  );
}
