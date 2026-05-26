export default function useMemoDeps<T>(
  deps: Record<keyof T, any>
): Record<keyof T, string> {
  return Object.entries(deps).reduce(
    (
      acc,
      [
        key,
        value,
      ]
    ) => {
      acc[key as keyof T] = JSON.stringify(value)

      return acc
    },
    {} as Record<keyof T, string>
  )
}
