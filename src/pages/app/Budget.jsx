import { useState } from 'react';
import { Box, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import StatCard from '../../components/widgets/StatCard';
import { BudgetBarChart, CategoryDonut } from '../../components/widgets/Charts';
import { budgetCategories, budgetMonths, formatFCFA, transactions } from '../../data/mock';

export default function Budget() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const [filter, setFilter] = useState('all');
  const cur = budgetMonths[budgetMonths.length - 1];
  const rows = transactions.filter((x) => (filter === 'all' ? true : filter === 'in' ? x.amount > 0 : x.amount < 0));

  return (
    <>
      <PageTitle title="Budget personnel" text="Décembre 2026 — montants fictifs en FCFA." />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2, mb: 2 }}>
        <StatCard icon={TrendingUpRoundedIcon} label="Entrées" value={formatFCFA(cur.entrees)} hint="Salaire et ventes" />
        <StatCard icon={TrendingDownRoundedIcon} label="Dépenses" value={formatFCFA(cur.depenses)} hint={`${Math.round((cur.depenses / cur.entrees) * 100)} % des entrées`} />
        <StatCard highlight icon={SavingsRoundedIcon} label="Solde" value={formatFCFA(cur.entrees - cur.depenses)} hint="Disponible ce mois-ci" />
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.4fr 1fr' }, gap: 2, mb: 2 }}>
        <Panel
          title="Entrées et dépenses — 6 mois"
          action={
            <Box sx={{ display: 'flex', gap: 2, fontSize: 12.5, color: c.muted }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}><Box sx={{ width: 10, height: 10, borderRadius: '3px', bgcolor: t.chart[0] }} />Entrées</Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}><Box sx={{ width: 10, height: 10, borderRadius: '3px', bgcolor: t.chart[2] }} />Dépenses</Box>
            </Box>
          }
        >
          <BudgetBarChart data={budgetMonths} height={280} />
        </Panel>
        <Panel title="Répartition des dépenses">
          <CategoryDonut data={budgetCategories} height={210} />
        </Panel>
      </Box>
      <Panel
        title="Dernières opérations"
        action={
          <Box sx={{ display: 'flex', gap: 1 }}>
            {[['all', 'Toutes'], ['in', 'Entrées'], ['out', 'Dépenses']].map(([k, l]) => (
              <Chip key={k} size="small" label={l} onClick={() => setFilter(k)} color={filter === k ? 'primary' : 'default'} variant={filter === k ? 'filled' : 'outlined'} />
            ))}
          </Box>
        }
      >
        <TableContainer sx={{ mx: -1, width: 'calc(100% + 16px)' }}>
          <Table size="small" sx={{ minWidth: 480, '& td, & th': { borderColor: c.border } }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: c.muted }}>Date</TableCell>
                <TableCell sx={{ color: c.muted }}>Libellé</TableCell>
                <TableCell sx={{ color: c.muted }}>Catégorie</TableCell>
                <TableCell align="right" sx={{ color: c.muted }}>Montant</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.id} hover>
                  <TableCell>{new Date(`${r.date}T00:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</TableCell>
                  <TableCell sx={{ fontWeight: 500 }}>{r.label}</TableCell>
                  <TableCell><Chip size="small" label={r.category} variant="outlined" sx={{ height: 22, fontSize: 11.5 }} /></TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, whiteSpace: 'nowrap', color: r.amount > 0 ? c.primary : c.text }}>
                    {r.amount > 0 ? '+ ' : '− '}{formatFCFA(r.amount)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Panel>
    </>
  );
}
