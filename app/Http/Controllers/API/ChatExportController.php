<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Conversation;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ChatExportController extends Controller
{
    public function exportCsv(Request $request, $id)
    {
        $conversation = Conversation::where('id', $id)
            ->where('business_id', $request->user()->business_id)
            ->with(['messages', 'visitor'])
            ->firstOrFail();

        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => "attachment; filename=\"chat-history-{$id}.csv\"",
        ];

        $callback = function () use ($conversation) {
            $file = fopen('php://output', 'w');
            fputcsv($file, ['ID', 'Sender Type', 'Sender Name', 'Content', 'Type', 'Timestamp']);

            foreach ($conversation->messages as $msg) {
                fputcsv($file, [
                    $msg->id,
                    $msg->sender_type,
                    $msg->sender_type === \App\Models\Visitor::class ? $conversation->visitor->name : 'Agent',
                    $msg->content,
                    $msg->type,
                    $msg->created_at->toDateTimeString(),
                ]);
            }

            fclose($file);
        };

        return new StreamedResponse($callback, 200, $headers);
    }
}
