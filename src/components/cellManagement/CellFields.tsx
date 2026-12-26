import { Check } from "lucide-react"
import { CELL_COLORS } from "../../constants/cellColors"

interface Props {
  name: string
  color: string
  onNameChange: (value: string) => void
  onColorChange: (value: string) => void
}

const colorNames = ["라벤더", "노랑", "분홍", "하늘", "민트", "보라"]

const CellFields = ({ name, color, onNameChange, onColorChange }: Props) => (
  <>
    <label className="flex flex-col gap-2 text-sm font-semibold">
      셀 이름
      <input
        className="w-full rounded-2xl border border-solid border-[#cbdccf] bg-white px-4 py-3.5 text-base placeholder:text-[#627469] focus:outline-[#194833]"
        placeholder="예: 사랑 셀"
        value={name}
        onChange={event => onNameChange(event.target.value)}
      />
    </label>
    <div role="group" aria-label="셀 색상">
      <p className="mb-2 text-sm font-semibold">셀 색상</p>
      <div className="grid grid-cols-6 gap-1.5">
        {CELL_COLORS.map((value, index) => (
          <button
            key={value}
            aria-label={colorNames[index]}
            aria-pressed={color === value}
            className="flex min-h-11 items-center justify-center rounded-2xl border-2 border-solid border-transparent p-0 text-[#194833] aria-pressed:border-[#194833]"
            style={{ backgroundColor: value }}
            onClick={() => onColorChange(value)}
          >
            {color === value && <Check size={19} strokeWidth={3} />}
          </button>
        ))}
      </div>
    </div>
  </>
)

export default CellFields
