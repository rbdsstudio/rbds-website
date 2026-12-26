// Runs once a day on Netlify (scheduled function) so the free Supabase project stays active.
export default async () => {
  const base = process.env.URL || "https://rbdsstudio.netlify.app";
  const res = await fetch(`${base}/api/keepalive`);
  console.log(`keepalive ${res.status}`);
};

export const config = { schedule: "30 3 * * *" };
