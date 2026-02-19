import { Button } from '@/uix/components/buttons';
import React, { useEffect, useRef, useState } from 'react';

type SliderProps = {
  min: number;
  max: number;
  minVal: number;
  maxVal: number;
  label: string;
};

const Slider: React.FC<SliderProps> = ({ min, max, minVal, maxVal, label }) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [minValue, setMinValue] = useState(minVal);
  const [maxValue, setMaxValue] = useState(maxVal);

  const getPercentage = (value: number) => {
    return ((value - min) / (max - min)) * 100;
  };

  const handleMouseDownMin = () => {
    document.addEventListener('mousemove', handleMouseMoveMin);
    document.addEventListener('mouseup', handleMouseUpMin);
  };

  const handleMouseMoveMin = (e: MouseEvent) => {
    const newValue = Math.round(getValue(e.clientX));
    if (newValue < maxValue && newValue >= min) {
      setMinValue(newValue);
    }
  };

  const handleMouseUpMin = () => {
    document.removeEventListener('mousemove', handleMouseMoveMin);
    document.removeEventListener('mouseup', handleMouseUpMin);
  };

  const handleMouseDownMax = () => {
    document.addEventListener('mousemove', handleMouseMoveMax);
    document.addEventListener('mouseup', handleMouseUpMax);
  };

  const handleMouseMoveMax = (e: MouseEvent) => {
    const newValue = Math.round(getValue(e.clientX));
    if (newValue > minValue && newValue <= max) {
      setMaxValue(newValue);
    }
  };

  const handleMouseUpMax = () => {
    document.removeEventListener('mousemove', handleMouseMoveMax);
    document.removeEventListener('mouseup', handleMouseUpMax);
  };

  const getValue = (clientX: number) => {
    if (!sliderRef.current) {
      return 0;
    }

    const { left, width } = sliderRef.current.getBoundingClientRect();
    const percentage = (clientX - left) / width;
    return (max - min) * percentage + min;
  };

  const changeMinValue = (value: number) => {
    if (value < maxValue && value >= min) {
      setMinValue(value);
    }
  };

  const changeMaxValue = (value: number) => {
    if (value > minValue && value <= max) {
      setMaxValue(value);
    }
  };

  useEffect(() => {
    setMinValue(minVal);
    setMaxValue(maxVal);
  }, [minVal, maxVal]);

  return (
    <div>
      <p>{label}</p>

      <div className="slider-flex-container">
        <input
          type="number"
          min={min}
          max={max}
          value={minValue}
          onChange={(e) => changeMinValue(Number(e.target.value))}
        />

        <input
          type="number"
          min={min}
          max={max}
          value={maxValue}
          onChange={(e) => changeMaxValue(Number(e.target.value))}
        />
      </div>

      <div className="slider" ref={sliderRef}>
        <div className="slider-track" />

        <div
          className="slider-range"
          style={{
            left: `${getPercentage(minValue)}%`,
            right: `${100 - getPercentage(maxValue)}%`
          }}
        />

        <div
          className="slider-thumb"
          style={{ left: `${getPercentage(minValue)}%` }}
          onMouseDown={handleMouseDownMin}
        />

        <div
          className="slider-thumb"
          style={{ left: `${getPercentage(maxValue)}%` }}
          onMouseDown={handleMouseDownMax}
        />
      </div>

      <div className="slider-flex-container">
        <Button
          preset="secondary"
          onClick={() => {
            setMinValue(min);
            setMaxValue(max);
          }}
        >
          Сбросить
        </Button>

        <Button
          preset="thirdly"
          // onClick={() => {
          //   console.log('minValue', minValue);
          //   console.log('maxValue', maxValue);
          // }}
        >
          Применить
        </Button>
      </div>
    </div>
  );
};

export default Slider;
