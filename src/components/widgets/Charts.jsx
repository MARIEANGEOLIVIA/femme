import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import { formatFCFA } from '../../data/mock';

const kFormat = (v) => `${Math.round(v / 1000)}k`;

function useChartStyle() {
  const { femme: t } = useTheme();
  const c = t.colors;
  return {
    t,
    c,
    axis: { stroke: c.muted, fontSize: 12, tickLine: false, axisLine: false },
    tooltip: {
      contentStyle: {
        background: c.surface,
        border: `1px solid ${c.border}`,
        borderRadius: Math.min(t.radius, 12),
        fontFamily: t.fonts.body,
        fontSize: 13,
        color: c.text,
      },
      cursor: { fill: c.surfaceAlt, opacity: 0.6 },
    },
  };
}

// Entrées vs dépenses, par mois (FCFA).
export function BudgetBarChart({ data, height = 260 }) {
  const { t, c, axis, tooltip } = useChartStyle();
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} barGap={4} margin={{ top: 8, right: 4, left: -12, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={c.border} />
        <XAxis dataKey="month" {...axis} />
        <YAxis tickFormatter={kFormat} {...axis} />
        <Tooltip formatter={(v) => formatFCFA(v)} {...tooltip} />
        <Bar dataKey="entrees" name="Entrées" fill={t.chart[0]} radius={[6, 6, 0, 0]} maxBarSize={22} />
        <Bar dataKey="depenses" name="Dépenses" fill={t.chart[2]} radius={[6, 6, 0, 0]} maxBarSize={22} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// Courbe des dépenses (aperçu tableau de bord).
export function SpendingAreaChart({ data, height = 220 }) {
  const { t, c, axis, tooltip } = useChartStyle();
  const gid = `area-${t.id}`;
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 4, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.chart[0]} stopOpacity={0.35} />
            <stop offset="100%" stopColor={t.chart[0]} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke={c.border} />
        <XAxis dataKey="month" {...axis} />
        <YAxis tickFormatter={kFormat} {...axis} />
        <Tooltip formatter={(v) => formatFCFA(v)} {...tooltip} />
        <Area type="monotone" dataKey="depenses" name="Dépenses" stroke={t.chart[0]} strokeWidth={2.5} fill={`url(#${gid})`} />
        <Area type="monotone" dataKey="entrees" name="Entrées" stroke={t.chart[1]} strokeWidth={2} strokeDasharray="5 5" fill="none" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// Répartition par catégorie (anneau + légende).
export function CategoryDonut({ data, height = 220, legend = true }) {
  const { t, c, tooltip } = useChartStyle();
  const total = data.reduce((s, d) => s + d.value, 0);
  if (!data.length) return <Box sx={{ color: c.muted, fontSize: 14, py: 2 }}>Aucune dépense ce mois-ci.</Box>;
  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: legend ? 'row' : 'column' }, alignItems: 'center', gap: 2 }}>
      <Box sx={{ width: '100%', maxWidth: 240, position: 'relative' }}>
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="92%" paddingAngle={2} stroke="none">
              {data.map((d, i) => <Cell key={d.name} fill={t.chart[i % t.chart.length]} />)}
            </Pie>
            <Tooltip formatter={(v) => formatFCFA(v)} {...tooltip} />
          </PieChart>
        </ResponsiveContainer>
        <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none', textAlign: 'center' }}>
          <Box>
            <Box sx={{ fontSize: 11.5, color: c.muted }}>Dépenses</Box>
            <Box sx={{ fontFamily: t.fonts.heading, fontWeight: 700, fontSize: 18, color: c.text }}>{kFormat(total)}</Box>
          </Box>
        </Box>
      </Box>
      {legend && (
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1, flex: 1, width: '100%' }}>
          {data.map((d, i) => (
            <Box component="li" key={d.name} sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: 13.5 }}>
              <Box sx={{ width: 10, height: 10, borderRadius: '3px', bgcolor: t.chart[i % t.chart.length], flexShrink: 0 }} />
              <Box sx={{ flex: 1 }}>{d.name}</Box>
              <Box sx={{ color: c.muted, fontVariantNumeric: 'tabular-nums' }}>{Math.round((d.value / total) * 100)} %</Box>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

// Humeur et sommeil sur la semaine.
export function MoodLineChart({ data, height = 220 }) {
  const { t, c, axis, tooltip } = useChartStyle();
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={c.border} />
        <XAxis dataKey="day" {...axis} />
        <YAxis {...axis} domain={[0, 10]} />
        <Tooltip {...tooltip} cursor={{ stroke: c.border }} />
        <Line type="monotone" dataKey="sommeil" name="Sommeil (h)" stroke={t.chart[2]} strokeWidth={2.5} dot={false} />
        <Line type="monotone" dataKey={(d) => (d.humeur == null ? null : d.humeur * 2)} name="Humeur (/10)" stroke={t.chart[0]} strokeWidth={2.5} dot={{ r: 3.5, fill: t.chart[0] }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
