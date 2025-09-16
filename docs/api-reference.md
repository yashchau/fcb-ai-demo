# FCB AI Demo - API Reference

## Authentication
All API calls require authentication headers:
```javascript
const headers = {
  'Authorization': `Bearer ${API_KEY}`,
  'Content-Type': 'application/json'
}
```

## Core Endpoints

### Content Generation
- **POST** `/api/generate-content`
  - Generate ad copy, headlines, descriptions
  - Parameters: `prompt`, `tone`, `length`, `style`
  - Response: Generated content array

### Analytics
- **GET** `/api/analytics/dashboard`
  - Get campaign performance metrics
  - Parameters: `dateRange`, `campaignId`
  - Response: Performance data object

### Collaboration
- **POST** `/api/collaborate/share`
  - Share content with team members
  - Parameters: `contentId`, `userId`, `permissions`
  - Response: Share link and permissions

## Integration APIs

### Asana Integration
- **GET** `/api/asana/tasks`
  - Fetch tasks from Asana
  - Parameters: `projectId`, `assignee`
  - Response: Task list

### Supabase Integration
- **POST** `/api/supabase/query`
  - Execute database queries
  - Parameters: `table`, `operation`, `data`
  - Response: Query results

## Error Handling
All endpoints return standardized error responses:
```javascript
{
  "error": true,
  "message": "Error description",
  "code": "ERROR_CODE",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

## Rate Limits
- Content Generation: 100 requests/hour
- Analytics: 1000 requests/hour
- Collaboration: 500 requests/hour
- Integrations: 200 requests/hour

## Webhooks
Configure webhooks for real-time updates:
- Content generation complete
- Collaboration updates
- Analytics alerts
- Integration sync status

