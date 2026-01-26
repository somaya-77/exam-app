import { Button, Icon, Timer } from "@/components";


export default function ControlShowQuestion({ onNext, onPrev, isFirst, isLast, currentQuestion }: any) {

    console.log("du", currentQuestion?.exam?.duration)
    return (
        <div className="flex gap-5">
            <Button onClick={onPrev} disabled={isFirst}>
                <Icon name="ChevronLeft" size={16} />
                Previous
            </Button>
            <Timer duration={Number(currentQuestion?.exam?.duration)
            } onTimeUp={onNext} key={onNext} />
            <Button onClick={onNext} disabled={isLast}>
                Next
                <Icon name="ChevronRight" size={16} />
            </Button>
        </div>
    )
}