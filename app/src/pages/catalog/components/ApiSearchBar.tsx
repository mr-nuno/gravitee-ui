import { InputAdornment, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

interface ApiSearchBarProps {
  value: string
  onChange: (value: string) => void
}

export const ApiSearchBar = ({ value, onChange }: ApiSearchBarProps) => (
  <TextField
    fullWidth
    placeholder="Search APIs…"
    value={value}
    onChange={(e) => { onChange(e.target.value) }}
    InputProps={{
      startAdornment: (
        <InputAdornment position="start">
          <SearchIcon />
        </InputAdornment>
      ),
    }}
  />
)
