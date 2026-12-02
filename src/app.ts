import express from 'express';
import type { Request, Response } from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

// Returns a finite number, or null if the value is missing, empty, or non-numeric.
function parseOperand(value: unknown): number | null {
    if (typeof value !== 'string' || value.trim() === '') return null;
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
}

function arithmetic(
    op: (a: number, b: number) => number,
    opts: { rejectZeroDivisor?: boolean } = {},
) {
    return function (req: Request, res: Response) {
        const a = parseOperand(req.query.a);
        const b = parseOperand(req.query.b);

        if (a === null || b === null) {
            res.status(400).json({ error: 'Invalid operands'});
            return;
        }
        if (opts.rejectZeroDivisor && b === 0) {
            res.status(400).json({ error: 'Division by zero'});
            return;
        }
        res.status(200).json({ result: op(a,b)});
    }
}

app.get('/api/v1/add', arithmetic((a, b) => a + b));
app.get('/api/v1/subtract', arithmetic((a, b) => a - b));
app.get('/api/v1/multiply', arithmetic((a, b) => a * b));
app.get('/api/v1/divide', arithmetic((a, b) => a / b, { rejectZeroDivisor: true}));