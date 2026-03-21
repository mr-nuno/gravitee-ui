import { useState, useEffect } from 'react'
import type { Observable } from 'rxjs'

export const useObservable = <T>(observable: Observable<T>, initialValue: T): T => {
  const [value, setValue] = useState<T>(initialValue)

  useEffect(() => {
    const subscription = observable.subscribe(setValue)
    return () => { subscription.unsubscribe() }
  }, [observable])

  return value
}
