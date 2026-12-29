import { useState } from 'react';
import { Box, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import StatCard from '../../components/widgets/StatCard';
import { BudgetBarChart, CategoryDonut } from '../../components/widgets/Charts';
import Pending from '../../components/widgets/Pending';
import AddDialog from '../../components/widgets/AddDialog';
import DeleteButton from '../../components/widgets/DeleteButton';
import { api } from '../../api/client';
import { useFeedback } from '../../api/feedback';
import useResource from '../../api/useResource';
import { formatFCFA } from '../../data/mock';
import { fromIso, todayIso } from '../../utils/dates';

const CATEGORIES = ['Alimentation', 'Logement', 'Transport', 'Enfants', 'Santé', 'Loisirs', 'Revenus', 'Autre'];

export default function Budget() {
  const { femme: t } = useTheme();
  const c = t.colors;
  const [filter, setFilter] = useState('all');
  const attempt = useFeedback();
  const summary = useResource('/budget/summary');
  const transactions = useResource(`/budget/transactions?limit=50${filter === 'all' ? '' : `&direction=${filter}`}`);
  const reload = () => {
    summary.reload();
    transactions.reload();
  };
  const add = async ({ kind, amount, ...values }) => {
    const value = Number(amount);
    await api.post('/budget/transactions', { ...values, amount: kind === 'out' ? -value : value });
    reload();
  };
  const remove = (id) => attempt(() => api.delete(`/budget/transactions/${id}`)).then(reload);

  if (!summary.data || !transactions.data) {
    return <Pending error={summary.error ?? transactions.error} reload={reload} />;
  }
  const cur = summary.data;
  const rows = transactions.data;
  const monthLabel = fromIso(`${cur.month}-01`).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

  return (
    <>
      <PageTitle
        title="Budget personnel"
        text={`${monthLabel[0].toUpperCase()}${monthLabel.slice(1)} — montants en FCFA.`}
        action={
          <AddDialog
            label="Ajouter une opération"
            onSubmit={add}
            fields={[
              { name: 'label', label: 'Libellé', required: true },
              { name: 'kind', label: 'Type', initial: 'out', options: [['out', 'Dépense'], ['in', 'Entrée']] },
              { name: 'amount', label: 'Montant (FCFA)', type: 'number', required: true, props: { slotProps: { htmlInput: { min: 1, step: 'any' } } } },
              { name: 'category', label: 'Catégorie', required: true, initial: 'Alimentation', options: CATEGORIES.map((x) => [x, x]) },
              { name: 'date', label: 'Date', type: 'date', required: true, initial: todayIso() },
            ]}
          />
        }
      />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2, mb: 2 }}>
        <StatCard icon={TrendingUpRoundedIcon} label="Entrées" value={formatFCFA(cur.entrees)} hint="Reçues ce mois-ci" />
        <StatCard icon={TrendingDownRoundedIcon} label="Dépenses" value={formatFCFA(cur.depenses)} hint={cur.entrees ? `${Math.round((cur.depenses / cur.entrees) * 100)} % des entrées` : 'Aucune entrée ce mois-ci'} />
        <StatCard highlight icon={SavingsRoundedIcon} label="Solde" value={`${cur.solde < 0 ? '− ' : ''}${formatFCFA(cur.solde)}`} hint="Disponible ce mois-ci" />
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
          <BudgetBarChart data={cur.months} height={280} />
        </Panel>
        <Panel title="Répartition des dépenses">
          <CategoryDonut data={cur.categories} height={210} />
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
                <TableCell />
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.id} hover>
                  <TableCell>{fromIso(r.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</TableCell>
                  <TableCell sx={{ fontWeight: 500 }}>{r.label}</TableCell>
                  <TableCell><Chip size="small" label={r.category} variant="outlined" sx={{ height: 22, fontSize: 11.5 }} /></TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, whiteSpace: 'nowrap', color: r.amount > 0 ? c.primary : c.text }}>
                    {r.amount > 0 ? '+ ' : '− '}{formatFCFA(r.amount)}
                  </TableCell>
                  <TableCell align="right" sx={{ width: 40, px: 0 }}><DeleteButton name={r.label} onDelete={() => remove(r.id)} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Panel>
    </>
  );
}
