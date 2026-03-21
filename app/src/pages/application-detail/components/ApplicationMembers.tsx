import { useEffect, useState } from 'react'
import { Avatar, Box, Chip, List, ListItem, ListItemAvatar, ListItemText } from '@mui/material'
import { apiClient } from '@services'
import type { ApplicationMember, ApplicationMembersResponse } from '@types'
import { LoadingSpinner } from '@components/shared/LoadingSpinner.tsx'
import { EmptyState } from '@components/shared/EmptyState.tsx'

interface ApplicationMembersProps {
  applicationId: string
}

export const ApplicationMembers = ({ applicationId }: ApplicationMembersProps) => {
  const [members, setMembers] = useState<ApplicationMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    apiClient
      .get<ApplicationMembersResponse>(`/applications/${applicationId}/members`)
      .then(({ data }) => {
        setMembers(data.data)
        setLoading(false)
      })
      .catch(() => { setLoading(false) })
  }, [applicationId])

  if (loading) {
    return <LoadingSpinner />
  }

  if (members.length === 0) {
    return <EmptyState message="No members found." />
  }

  return (
    <Box sx={{ mt: 2 }}>
      <List disablePadding>
        {members.map((member) => (
          <ListItem key={member.id ?? member.reference} disableGutters>
            <ListItemAvatar>
              <Avatar>{(member.display_name ?? '?')[0]?.toUpperCase()}</Avatar>
            </ListItemAvatar>
            <ListItemText primary={member.display_name ?? member.reference} />
            <Chip label={member.role} size="small" />
          </ListItem>
        ))}
      </List>
    </Box>
  )
}
