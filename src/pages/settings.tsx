import { User, Bell, Shield, Palette, Globe, LogOut } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { userProfile, type PageId } from "@/lib/data"

type SettingsProps = {
  onNavigate: (page: PageId) => void
}

export function SettingsPage({ onNavigate }: SettingsProps) {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Settings</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">Manage your account, preferences, and privacy.</p>
      </div>

      {/* Profile */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center gap-1.5">
            <User className="size-4 text-muted-foreground" />
            <CardTitle className="text-sm">Profile Information</CardTitle>
          </div>
          <CardDescription className="text-xs">Update your personal details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Avatar className="size-12">
              <AvatarFallback className="bg-muted text-sm font-medium text-muted-foreground">
                {userProfile.avatarInitials}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold">{userProfile.name}</p>
              <p className="text-xs text-muted-foreground">Premium Member · Joined Jan 2026</p>
              <Button variant="outline" size="xs" className="mt-1.5">Change Avatar</Button>
            </div>
          </div>
          <Separator />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="settings-name" className="text-sm">Full Name</Label>
              <Input id="settings-name" defaultValue={userProfile.name} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="settings-email" className="text-sm">Email</Label>
              <Input id="settings-email" type="email" defaultValue="rahul.sharma@email.com" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="settings-phone" className="text-sm">Phone</Label>
              <Input id="settings-phone" type="tel" defaultValue="+91 98765 43210" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="settings-occupation" className="text-sm">Occupation</Label>
              <Input id="settings-occupation" defaultValue="Software Engineer" />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm">Cancel</Button>
            <Button size="sm">Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center gap-1.5">
            <Bell className="size-4 text-muted-foreground" />
            <CardTitle className="text-sm">Notifications</CardTitle>
          </div>
          <CardDescription className="text-xs">Choose what updates you want to receive.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1">
          {[
            { label: "Credit score updates", desc: "Get notified when your score changes.", defaultChecked: true },
            { label: "Investment recommendations", desc: "New AI-suggested investment opportunities.", defaultChecked: true },
            { label: "Bill payment reminders", desc: "Reminders before due dates.", defaultChecked: true },
            { label: "Weekly financial summary", desc: "A digest of your financial activity.", defaultChecked: false },
          ].map((item, i, arr) => (
            <div key={item.label}>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch defaultChecked={item.defaultChecked} aria-label={item.label} />
              </div>
              {i < arr.length - 1 && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Privacy & Security */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center gap-1.5">
            <Shield className="size-4 text-muted-foreground" />
            <CardTitle className="text-sm">Privacy &amp; Security</CardTitle>
          </div>
          <CardDescription className="text-xs">Control your data and account security.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1">
          {[
            { label: "Two-factor authentication", desc: "Add an extra layer of security to your account.", defaultChecked: true },
            { label: "Share data for AI insights", desc: "Allow AI to analyze your data for personalized recommendations.", defaultChecked: true },
            { label: "Anonymous usage analytics", desc: "Help improve the product with anonymized data.", defaultChecked: false },
          ].map((item, i, arr) => (
            <div key={item.label}>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch defaultChecked={item.defaultChecked} aria-label={item.label} />
              </div>
              {i < arr.length - 1 && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center gap-1.5">
            <Palette className="size-4 text-muted-foreground" />
            <CardTitle className="text-sm">Preferences</CardTitle>
          </div>
          <CardDescription className="text-xs">Customize your experience.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1">
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-2.5">
              <Globe className="size-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Currency</p>
                <p className="text-xs text-muted-foreground">Indian Rupee (₹)</p>
              </div>
            </div>
            <Button variant="outline" size="xs">Change</Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium">Theme</p>
              <p className="text-xs text-muted-foreground">Dark mode (recommended)</p>
            </div>
            <Button variant="outline" size="xs">Dark</Button>
          </div>
        </CardContent>
      </Card>

      {/* Logout */}
      <Card className="border-destructive/20">
        <CardContent className="flex items-center justify-between p-4">
          <div>
            <p className="text-sm font-medium text-destructive">Logout</p>
            <p className="text-xs text-muted-foreground">Sign out of your account on this device.</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => onNavigate("login")}>
            <LogOut className="size-3.5" />
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
