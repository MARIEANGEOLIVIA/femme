import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Autocomplete, Box, Button, IconButton, InputAdornment, MenuItem, TextField, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import Panel, { PageTitle } from '../../components/widgets/Panel';
import Pending from '../../components/widgets/Pending';
import useResource from '../../api/useResource';

const TESTAMENTS = { ancien: 'Ancien Testament', nouveau: 'Nouveau Testament' };

// Dernier chapitre lu, retenu sur cet appareil.
const LAST_READ = 'femme-bible';
const lastRead = () => {
  try {
    return JSON.parse(localStorage.getItem(LAST_READ)) ?? {};
  } catch {
    return {};
  }
};

function Reader({ books, bookId, chapter, verse, onOpen }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  const { data, error, reload } = useResource(`/bible/books/${bookId}/${chapter}`);
  const loaded = data?.book === bookId && data.chapter === chapter;

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(LAST_READ, JSON.stringify({ livre: bookId, chapitre: chapter }));
    } catch {
      // Stockage indisponible : la lecture reprendra au début.
    }
    if (verse) document.getElementById(`verset-${verse}`)?.scrollIntoView({ block: 'center' });
    else window.scrollTo({ top: 0 });
  }, [loaded, bookId, chapter, verse]);

  const index = books.findIndex((b) => b.id === bookId);
  const book = books[index];
  const previousBook = books[index - 1];
  const nextBook = books[index + 1];
  const previous = chapter > 1 ? [book, chapter - 1] : previousBook && [previousBook, previousBook.chapters];
  const next = chapter < book.chapters ? [book, chapter + 1] : nextBook && [nextBook, 1];

  return (
    <>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 120px', sm: '320px 140px' }, gap: 1.5, mb: 2 }}>
        <Autocomplete
          size="small"
          disableClearable
          options={books}
          value={book}
          groupBy={(b) => TESTAMENTS[b.testament]}
          getOptionLabel={(b) => b.name}
          isOptionEqualToValue={(a, b) => a.id === b.id}
          onChange={(_, b) => onOpen(b.id, 1)}
          noOptionsText="Aucun livre trouvé"
          renderInput={(params) => <TextField {...params} label="Livre" />}
        />
        <TextField size="small" select label="Chapitre" value={chapter} onChange={(e) => onOpen(bookId, Number(e.target.value))}>
          {Array.from({ length: book.chapters }, (_, i) => <MenuItem key={i} value={i + 1}>{i + 1}</MenuItem>)}
        </TextField>
      </Box>
      {loaded ? (
        <Panel>
          <Typography variant="h4" component="h2" sx={{ fontSize: { xs: 24, md: 30 }, mb: 2 }}>{data.name} {data.chapter}</Typography>
          <Box sx={{ maxWidth: 760, fontSize: { xs: 16.5, md: 17.5 }, lineHeight: 1.85 }}>
            {data.verses.map((text, i) => (
              <Box
                key={i}
                id={`verset-${i + 1}`}
                component="p"
                sx={{ m: 0, mb: 0.75, px: 1, borderRadius: '8px', bgcolor: verse === i + 1 ? c.surfaceAlt : 'transparent' }}
              >
                <Box component="sup" sx={{ mr: 0.75, fontSize: 11.5, fontWeight: 700, color: c.primary }}>{i + 1}</Box>
                {text}
              </Box>
            ))}
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, mt: 3 }}>
            {previous ? (
              <Button startIcon={<ArrowBackRoundedIcon />} onClick={() => onOpen(previous[0].id, previous[1])}>{previous[0].name} {previous[1]}</Button>
            ) : <span />}
            {next && (
              <Button endIcon={<ArrowForwardRoundedIcon />} onClick={() => onOpen(next[0].id, next[1])}>{next[0].name} {next[1]}</Button>
            )}
          </Box>
        </Panel>
      ) : (
        <Pending error={error} reload={reload} />
      )}
    </>
  );
}

function Results({ query, onOpen }) {
  const { femme: t } = useTheme();
  const c = t.colors;
  const { data, error, reload } = useResource(`/bible/search?q=${encodeURIComponent(query)}`);
  if (error || !data) return <Pending error={error} reload={reload} />;

  const { reference, results, total } = data;
  const title = total > results.length ? `${total} versets trouvés, les ${results.length} premiers affichés` : `${total} verset(s) trouvé(s)`;
  return (
    <Panel title={title}>
      {reference && (
        <Button variant="contained" sx={{ mb: 2 }} onClick={() => onOpen(reference.book, reference.chapter, reference.verse)}>
          Ouvrir {reference.name} {reference.chapter}{reference.verse ? `:${reference.verse}` : ''}
        </Button>
      )}
      {!total && !reference && <Box sx={{ color: c.muted, py: 2 }}>Aucun verset ne contient tous ces mots.</Box>}
      <Box sx={{ display: 'grid', gap: 1 }}>
        {results.map((r) => (
          <Box
            key={`${r.book}-${r.chapter}-${r.verse}`}
            component="button"
            type="button"
            onClick={() => onOpen(r.book, r.chapter, r.verse)}
            sx={{
              all: 'unset',
              cursor: 'pointer',
              p: 1.5,
              borderRadius: `${Math.min(t.radius, 14)}px`,
              border: `1px solid ${c.border}`,
              '&:hover': { bgcolor: c.surfaceAlt },
              '&:focus-visible': { outline: `2px solid ${c.primary}`, outlineOffset: 2 },
            }}
          >
            <Box sx={{ fontSize: 13, fontWeight: 700, color: c.primary }}>{r.name} {r.chapter}:{r.verse}</Box>
            <Box sx={{ fontSize: 15, lineHeight: 1.6 }}>{r.text}</Box>
          </Box>
        ))}
      </Box>
    </Panel>
  );
}

// Lecture et recherche dans la Bible. La position est dans l'adresse :
// ?livre=JHN&chapitre=3&verset=16, ou ?q=berger pour une recherche.
export default function Bible() {
  const [params, setParams] = useSearchParams();
  const { data: books, error, reload } = useResource('/bible/books');
  const query = params.get('q') ?? '';
  const [text, setText] = useState(query);

  if (!books) return <Pending error={error} reload={reload} />;

  const saved = params.has('livre') ? { livre: params.get('livre'), chapitre: params.get('chapitre') } : lastRead();
  const book = books.find((b) => b.id === saved.livre) ?? books[0];
  const wanted = Number(saved.chapitre);
  const chapter = Number.isInteger(wanted) && wanted >= 1 && wanted <= book.chapters ? wanted : 1;

  const open = (livre, chapitre, verset) => {
    setText('');
    setParams({ livre, chapitre, ...(verset && { verset }) });
  };
  const search = (e) => {
    e.preventDefault();
    const q = text.trim();
    if (q.length >= 2) setParams({ q });
  };
  const clear = () => {
    setText('');
    setParams({});
  };

  return (
    <>
      <PageTitle title="Bible" text="Louis Segond 1910. Lisez un chapitre ou cherchez un passage." />
      <Box component="form" role="search" onSubmit={search} sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
        <TextField
          size="small"
          fullWidth
          label="Rechercher un mot ou une référence"
          placeholder="berger, Jean 3:16…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          slotProps={{
            htmlInput: { maxLength: 100 },
            input: {
              endAdornment: (text || query) && (
                <InputAdornment position="end">
                  <IconButton size="small" edge="end" aria-label="Effacer la recherche" onClick={clear}><CloseRoundedIcon fontSize="small" /></IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
        <Button type="submit" variant="contained" startIcon={<SearchRoundedIcon />} sx={{ flexShrink: 0 }}>Chercher</Button>
      </Box>
      {query ? (
        <Results key={query} query={query} onOpen={open} />
      ) : (
        <Reader books={books} bookId={book.id} chapter={chapter} verse={Number(params.get('verset')) || null} onOpen={open} />
      )}
    </>
  );
}
