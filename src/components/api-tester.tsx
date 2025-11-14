'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2, Play, CheckCircle, XCircle } from 'lucide-react'

interface APITesterProps {
  endpoint: string
  method?: string
  title: string
  description: string
  params: Array<{
    name: string
    type: string
    required: boolean
    description: string
    defaultValue?: string
  }>
}

export function APITester({ endpoint, method = 'GET', title, description, params }: APITesterProps) {
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [paramValues, setParamValues] = useState<Record<string, string>>({})

  const handleTest = async () => {
    setLoading(true)
    setError(null)
    setResponse(null)

    try {
      // Build query string
      const queryParams = new URLSearchParams()
      Object.entries(paramValues).forEach(([key, value]) => {
        if (value) queryParams.append(key, value)
      })

      const url = `${endpoint}?${queryParams.toString()}`
      const res = await fetch(url)
      const data = await res.json()

      if (!res.ok) {
        setError(data.error?.message || 'An error occurred')
      } else {
        setResponse(data)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="border-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="font-mono text-xs">
              {method}
            </Badge>
            <CardTitle className="text-xl">{title}</CardTitle>
          </div>
        </div>
        <CardDescription className="text-base mt-2">{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Parameters */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-muted-foreground">Parameters</h4>
          {params.map((param) => (
            <div key={param.name} className="space-y-1">
              <label className="text-sm font-medium flex items-center gap-2">
                {param.name}
                {param.required && <Badge variant="destructive" className="text-xs">Required</Badge>}
                <span className="text-muted-foreground font-normal">({param.type})</span>
              </label>
              <input
                type="text"
                placeholder={param.defaultValue || param.description}
                className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm"
                value={paramValues[param.name] || ''}
                onChange={(e) =>
                  setParamValues((prev) => ({ ...prev, [param.name]: e.target.value }))
                }
              />
              <p className="text-xs text-muted-foreground">{param.description}</p>
            </div>
          ))}
        </div>

        {/* Request URL Preview */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-muted-foreground">Request URL</h4>
          <div className="bg-muted p-3 rounded-md">
            <code className="text-xs break-all">
              {endpoint}
              {Object.keys(paramValues).some((key) => paramValues[key]) && '?'}
              {Object.entries(paramValues)
                .filter(([_, value]) => value)
                .map(([key, value], i) => (i > 0 ? '&' : '') + `${key}=${encodeURIComponent(value)}`)
                .join('')}
            </code>
          </div>
        </div>

        {/* Test Button */}
        <Button onClick={handleTest} disabled={loading} className="w-full" size="lg">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Testing...
            </>
          ) : (
            <>
              <Play className="mr-2 h-4 w-4" />
              Test API
            </>
          )}
        </Button>

        {/* Response */}
        {(response || error) && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-semibold text-muted-foreground">Response</h4>
              {error ? (
                <XCircle className="h-4 w-4 text-destructive" />
              ) : (
                <CheckCircle className="h-4 w-4 text-green-500" />
              )}
            </div>
            <div className="bg-muted p-4 rounded-md max-h-96 overflow-y-auto">
              <pre className="text-xs">
                {error || JSON.stringify(response, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
