import { Button, Icon, Timer } from "@/components";

export default function ControlShowQuestion({ onNext, onPrev, isFirst, isLast, currentQuestion, questionIndex }: any) {

    return (
        <div className="flex gap-5 items-center">
            <Button onClick={onPrev} disabled>
                <Icon name="ChevronLeft" size={6} />
                Previous
            </Button>

            {currentQuestion?.exam?.duration && (
                <Timer duration={Number(currentQuestion?.exam?.duration)
                } onTimeUp={onNext} key={questionIndex}
                />
            )}

            <Button onClick={onNext} disabled={isLast}>
                Next
                <Icon name="ChevronRight" size={6} />
            </Button>
        </div>
    )
}