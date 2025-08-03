import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Brain, CheckCircle, X, Users, Home, DollarSign, Calendar } from "lucide-react";

const SmartMatchingView = () => {
  const unmatchedTransactions = [
    {
      id: "TXN002",
      date: "2024-01-14",
      amount: "£450.00",
      description: "ROOM 3 PAYMENT",
      type: "Bank Transfer",
      suggestions: [
        {
          confidence: 95,
          tenancyRef: "TEN012",
          tenant: "Charlie Davis",
          property: "Room 3, 45 High Street",
          reason: "Exact room match + amount match"
        },
        {
          confidence: 78,
          tenancyRef: "TEN015", 
          tenant: "Alice Cooper",
          property: "Room 1, 45 High Street",
          reason: "Amount match + property match"
        }
      ]
    },
    {
      id: "TXN005",
      date: "2024-01-11", 
      amount: "£420.00",
      description: "EMMA D ROOM5",
      type: "Bank Transfer",
      suggestions: [
        {
          confidence: 92,
          tenancyRef: "TEN018",
          tenant: "Emma Davis",
          property: "Room 5, 12 Victoria Road",
          reason: "Name match + room number + amount match"
        }
      ]
    },
    {
      id: "TXN006",
      date: "2024-01-10",
      amount: "£1,800.00", 
      description: "TECH SOLUTIONS PAYMENT",
      type: "Bank Transfer",
      suggestions: [
        {
          confidence: 88,
          tenancyRef: "TEN008",
          tenant: "Tech Solutions Ltd",
          property: "78 Main Street",
          reason: "Company name match + amount match"
        }
      ]
    }
  ];

  const matchingRules = [
    { id: 1, type: "Name + Amount", active: true, priority: 1 },
    { id: 2, type: "Property Address", active: true, priority: 2 },
    { id: 3, type: "Room Number + Property", active: true, priority: 3 },
    { id: 4, type: "Amount + Date Range", active: false, priority: 4 },
    { id: 5, type: "Custom Keywords", active: true, priority: 5 }
  ];

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-success";
    if (confidence >= 70) return "text-warning";
    return "text-destructive";
  };

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 90) return "default";
    if (confidence >= 70) return "secondary";
    return "destructive";
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
            <Brain className="h-8 w-8 text-primary" />
            Smart Matching
          </h1>
          <p className="text-muted-foreground">AI-powered transaction matching and reconciliation</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Configure Rules</Button>
          <Button className="gap-2">
            <Brain className="h-4 w-4" />
            Auto-Match All
          </Button>
        </div>
      </div>

      {/* Matching Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Suggestions Ready</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-success" />
              <div>
                <p className="text-2xl font-bold text-success">89%</p>
                <p className="text-sm text-muted-foreground">Avg Confidence</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div>
              <p className="text-2xl font-bold">£2,670</p>
              <p className="text-sm text-muted-foreground">Value to Match</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div>
              <p className="text-2xl font-bold">3</p>
              <p className="text-sm text-muted-foreground">Manual Reviews</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Unmatched Transactions */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Suggested Matches</CardTitle>
              <p className="text-sm text-muted-foreground">Review AI-powered matching suggestions</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {unmatchedTransactions.map((transaction) => (
                  <div key={transaction.id} className="p-4 border rounded-lg">
                    <div className="mb-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-medium text-lg">{transaction.amount}</p>
                          <p className="text-sm text-muted-foreground">{transaction.description}</p>
                          <p className="text-xs text-muted-foreground">{transaction.date} • {transaction.type}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Suggested Matches:</h4>
                      {transaction.suggestions.map((suggestion, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant={getConfidenceBadge(suggestion.confidence)}>
                                {suggestion.confidence}% match
                              </Badge>
                              <p className="font-medium">{suggestion.tenant}</p>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">{suggestion.property}</p>
                            <p className="text-xs text-muted-foreground">
                              Tenancy: {suggestion.tenancyRef} • {suggestion.reason}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <X className="h-4 w-4" />
                            </Button>
                            <Button size="sm" className="gap-1">
                              <CheckCircle className="h-4 w-4" />
                              Match
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Matching Rules */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Matching Rules</CardTitle>
              <p className="text-sm text-muted-foreground">Configure automatic matching criteria</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {matchingRules.map((rule) => (
                  <div key={rule.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{rule.type}</p>
                      <p className="text-xs text-muted-foreground">Priority: {rule.priority}</p>
                    </div>
                    <Badge variant={rule.active ? "default" : "secondary"}>
                      {rule.active ? "Active" : "Disabled"}
                    </Badge>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t">
                <h4 className="font-semibold mb-3">Quick Actions</h4>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Users className="h-4 w-4" />
                    Add Custom Keywords
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Home className="h-4 w-4" />
                    Property Name Aliases
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <DollarSign className="h-4 w-4" />
                    Amount Tolerance
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Calendar className="h-4 w-4" />
                    Date Range Rules
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SmartMatchingView;