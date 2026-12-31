import { color } from 'chart.js/helpers'

import { getInterpolatedColorByValue } from '../../src/colors'

const scale = {
  getDecimalForPixel: (pixel) => pixel / 100,
  getPixelForValue: (value) => value,
  options: { reverse: false },
}

function legendColorAt(stops, value) {
  const option = {
    axis: 'y',
    datasetIndex: 0,
    scale,
    stopColors: stops.map(([stop, css]) => ({ color: color(css), stop })),
  }
  const state = { options: new Map([['backgroundColor', [option]]]) }
  return getInterpolatedColorByValue(
    state,
    { key: 'backgroundColor', legendItemKey: 'fillStyle' },
    0,
    value
  )
}

describe('getInterpolatedColorByValue', () => {
  it('interpolates alpha when the end color is more transparent', () => {
    const stops = [
      [0, 'rgba(255, 0, 0, 1)'],
      [1, 'rgba(0, 0, 255, 0)'],
    ]
    for (const [value, expectedAlpha] of [
      [25, 0.75],
      [50, 0.5],
      [75, 0.25],
    ]) {
      expect(legendColorAt(stops, value).rgb.a).toBeCloseTo(expectedAlpha, 5)
    }
  })

  it('uses the local fraction between interior stops for alpha', () => {
    const stops = [
      [0.2, 'rgba(255, 0, 0, 1)'],
      [0.4, 'rgba(0, 0, 255, 0)'],
    ]
    expect(legendColorAt(stops, 30).rgb.a).toBeCloseTo(0.5, 5)
  })

  it('keeps interpolating alpha when the end color is more opaque', () => {
    const stops = [
      [0, 'rgba(255, 0, 0, 0)'],
      [1, 'rgba(0, 0, 255, 1)'],
    ]
    expect(legendColorAt(stops, 50).rgb.a).toBeCloseTo(0.5, 5)
  })

  it('keeps the scale-wide fraction for steady opacity between interior stops', () => {
    const stops = [
      [0.2, 'rgba(255, 0, 0, 0)'],
      [0.4, 'rgba(0, 0, 255, 1)'],
    ]
    expect(legendColorAt(stops, 30).rgb.a).toBeCloseTo(0.3, 5)
  })
})
