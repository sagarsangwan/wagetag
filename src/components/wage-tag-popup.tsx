'use client'

import { useEffect, useState } from 'react'
import { Slider } from '@/components/ui/slider'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

type IncomeMode = 'monthly' | 'hourly' | 'freelancer' | 'student'
interface syncStorageData{
  income:string
  incomeMode:IncomeMode
  workingHours:number
}
export function WageTagPopup() {
  const [incomeMode, setIncomeMode] = useState<IncomeMode>('monthly')
  const [income, setIncome] = useState('')
  const [workingHours, setWorkingHours] = useState(8)

  
  useEffect(()=>{
    const result = browser
  },[])

  const saveToChromeStroage=()=>{
    chrome.storage.sync.set({
    "income":income, "incomeMode":incomeMode, "workingHours":workingHours
    })
}
  useEffect(()=>{
    saveToChromeStroage()
  },[income, incomeMode, workingHours])

  const getPlaceholder = () => {
    switch (incomeMode) {
      case 'monthly':
        return 'Monthly income'
      case 'hourly':
        return 'Hourly rate'
      case 'freelancer':
        return 'Monthly rate'
      case 'student':
        return 'Monthly Pocket Money'
    }
  }

  return (
    <div className="w-max bg-background text-foreground p-4">

      <div className="mb-6">
        <h1 className="text-lg font-semibold">WageTag</h1>
        <p className="text-xs text-muted-foreground">Price → Time</p>
      </div>

      <div className="mb-6">
        <Label className="text-xs mb-2 block">How do you earn?</Label>
        <Tabs value={incomeMode} onValueChange={(value) => setIncomeMode(value as IncomeMode)}>
          <TabsList className="grid w-full grid-cols-4 h-8">
            <TabsTrigger value="monthly" className="text-xs py-1">Monthly</TabsTrigger>
            <TabsTrigger value="hourly" className="text-xs py-1">Hourly</TabsTrigger>
            <TabsTrigger value="freelancer" className="text-xs py-1">Freelancer</TabsTrigger>
            <TabsTrigger value="student" className="text-xs py-1">Student</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="mb-6">
        <Input
          type="number"
          placeholder={getPlaceholder()}
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          className="h-8 text-sm"
        />
      </div>

      <div className="mb-6">
        <Label className="text-xs mb-3 block">Working hours per day</Label>
        <Slider
          value={[workingHours]}
          onValueChange={(value) => setWorkingHours(value[0])}
          min={4}
          max={12}
          step={1}
          className="w-full"
        />
        <p className="text-xs text-muted-foreground mt-2">{workingHours} hours/day</p>
      </div>

     

      <div className="pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          Prices are translated into working time
        </p>
      </div>
    </div>
  )
}
